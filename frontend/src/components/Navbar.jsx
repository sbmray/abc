import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">Wellness Portal</span>
      </div>
      <nav className="navbar-links">
        <Link to="/public-info">Public Info</Link>
        {user && user.role === 'patient' && (
          <Link to="/patient/dashboard">Patient Dashboard</Link>
        )}
        {user && user.role === 'provider' && (
          <Link to="/provider/dashboard">Provider Dashboard</Link>
        )}
        {user && <Link to="/profile">Profile</Link>}
      </nav>
      <div className="navbar-right">
        {user ? (
          <>
            <span className="navbar-user">
              {user.name} ({user.role})
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-text">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;


