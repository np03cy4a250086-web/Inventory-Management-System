import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { registerAdmin } from '../services/authService';
import { useToast } from '../context/ToastContext';

const initialForm = { username: '', email: '', password: '', confirmPassword: '' };

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  function validate() {
    const next = {};
    if (!form.username.trim()) next.username = 'Username is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!form.password) next.password = 'Password is required';
    else if (form.password.length < 8) next.password = 'Password must be at least 8 characters';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords must match';
    return next;
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerAdmin(form);
      showToast('Administrator account created. Please log in.', 'success');
      navigate('/login');
    } catch (err) {
      const apiErrors = {};
      (err.response?.data?.errors || []).forEach((e) => { apiErrors[e.field] = e.message; });
      setErrors(apiErrors);
      showToast(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <p className="auth-eyebrow">Bakery Inventory Management System</p>
        <h1>Create Admin Account</h1>
        <p>This account will be used to log in and manage your bakery's inventory.</p>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput label="Username" name="username" value={form.username} onChange={handleChange} error={errors.username} autoComplete="username" />
          <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
          <FormInput label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} autoComplete="new-password" />
          <FormInput label="Confirm Password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} autoComplete="new-password" />
          <button type="submit" className="btn btn-primary auth-btn" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create Admin Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
