import { useNavigate } from 'react-router-dom';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-mark">B</div>
        <p className="auth-eyebrow">Bakery Inventory Management System</p>
        <h1>Welcome</h1>
        <p>Create your first administrator account to start managing your bakery's inventory.</p>
        <button className="btn btn-primary auth-btn" onClick={() => navigate('/register')}>
          Create Admin Account
        </button>
      </div>
    </div>
  );
}
