import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.username || !form.password) {
      setError('Username and password are required');
      return;
    }

    setSubmitting(true);
    try {
      await login(form.username, form.password);
      showToast('Login successful', 'success');
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid login credentials';
      setError(message);
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <p className="auth-eyebrow">Bakery Inventory Management System</p>
        <h1>Welcome back</h1>
        <p>Log in to manage your bakery's suppliers and products.</p>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput label="Username" name="username" value={form.username} onChange={handleChange} autoComplete="username" />
          <FormInput label="Password" name="password" type="password" value={form.password} onChange={handleChange} autoComplete="current-password" />
          {error && <div className="form-error" style={{ marginBottom: 14 }}>{error}</div>}
          <button type="submit" className="btn btn-primary auth-btn" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log In'}
          </button>
        </form>
      </div>
    </div>
  );
}
