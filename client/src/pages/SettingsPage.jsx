import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1>Settings</h1>
      <p>Your administrator account details.</p>

      <div className="card" style={{ maxWidth: 480, marginTop: 18 }}>
        <dl className="settings-list">
          <div className="settings-row">
            <dt>Username</dt>
            <dd>{user?.username}</dd>
          </div>
          <div className="settings-row">
            <dt>Email</dt>
            <dd>{user?.email}</dd>
          </div>
        </dl>
        <button className="btn btn-danger" style={{ marginTop: 20 }} onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
