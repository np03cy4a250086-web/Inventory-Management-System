import { useState } from 'react';
import FormInput from './FormInput';

export default function SupplierForm({ initialValues, onSubmit, submitting, submitLabel }) {
  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    ...initialValues,
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!form.companyName.trim()) next.companyName = 'Company name is required';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!form.phone.trim()) next.phone = 'Phone number is required';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await onSubmit(form);
    } catch (err) {
      const apiErrors = {};
      (err.response?.data?.errors || []).forEach((e) => { apiErrors[e.field] = e.message; });
      setErrors(apiErrors);
      throw err;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormInput label="Company Name" name="companyName" value={form.companyName} onChange={handleChange} error={errors.companyName} />
      <FormInput label="Contact Person" name="contactPerson" value={form.contactPerson} onChange={handleChange} error={errors.contactPerson} />
      <div className="form-row">
        <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormInput label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} />
      </div>
      <FormInput label="Address" name="address" value={form.address || ''} onChange={handleChange} error={errors.address} />
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}
