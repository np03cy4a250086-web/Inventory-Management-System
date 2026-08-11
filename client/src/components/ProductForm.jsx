import { useEffect, useState } from 'react';
import FormInput from './FormInput';
import { API_ORIGIN } from '../services/api';

export default function ProductForm({ initialValues, suppliers, categories, onSubmit, submitting, submitLabel }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    quantity: '',
    supplierId: '',
    ...initialValues,
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(
    initialValues?.image ? `${API_ORIGIN}/uploads/${initialValues.image}` : null
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({ ...prev, ...initialValues }));
      if (initialValues.image) setPreview(`${API_ORIGIN}/uploads/${initialValues.image}`);
    }
  }, [initialValues]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Product name is required';
    if (!form.category) next.category = 'Category is required';
    if (form.price === '' || form.price === null) next.price = 'Price is required';
    else if (Number(form.price) < 0) next.price = 'Price cannot be negative';
    if (form.quantity === '' || form.quantity === null) next.quantity = 'Quantity is required';
    else if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 0) {
      next.quantity = 'Quantity must be a whole number, zero or greater';
    }
    if (!form.supplierId) next.supplierId = 'Supplier is required';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await onSubmit({ ...form, imageFile });
    } catch (err) {
      const apiErrors = {};
      (err.response?.data?.errors || []).forEach((e) => { apiErrors[e.field] = e.message; });
      setErrors(apiErrors);
      throw err;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormInput label="Product Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
      <FormInput as="textarea" label="Description" name="description" value={form.description || ''} onChange={handleChange} error={errors.description} rows={3} />

      <div className="form-row">
        <FormInput as="select" label="Category" name="category" value={form.category} onChange={handleChange} error={errors.category}>
          <option value="">Select a category</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </FormInput>
        <FormInput as="select" label="Supplier" name="supplierId" value={form.supplierId} onChange={handleChange} error={errors.supplierId}>
          <option value="">Select a supplier</option>
          {suppliers.map((s) => <option key={s.id} value={s.id}>{s.companyName}</option>)}
        </FormInput>
      </div>

      <div className="form-row">
        <FormInput label="Price ($)" name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} error={errors.price} />
        <FormInput label="Quantity" name="quantity" type="number" step="1" min="0" value={form.quantity} onChange={handleChange} error={errors.quantity} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="image">Product Image</label>
        <input id="image" type="file" accept="image/*" onChange={handleImageChange} className="form-input" />
        {preview && <img src={preview} alt="Product preview" className="image-preview" />}
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}
