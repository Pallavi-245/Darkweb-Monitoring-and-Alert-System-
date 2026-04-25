import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, ExternalLink, LogOut } from 'lucide-react';

function Navbar({ isPopup }) {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const openFullTab = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
    } else {
      window.open(window.location.href, '_blank');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Shield color="var(--accent-cyan)" size={28} />
        <h2 className="mono" style={{ margin: 0, fontSize: '1.2rem', textShadow: '0 0 10px rgba(0,255,204,0.3)' }}>DarkShield</h2>
      </div>
      
      <div className="nav-links">
        {token && (
          <>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Search</Link>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
            <Link to="/threat-feed" className={location.pathname === '/threat-feed' ? 'active' : ''}>Threat Feed</Link>
            <Link to="/alerts" className={location.pathname === '/alerts' ? 'active' : ''}>Alerts</Link>
            
            <button onClick={handleLogout} className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: 'transparent', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        )}
        
        {!token && (
          <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Login</Link>
        )}

        {isPopup && (
          <button onClick={openFullTab} className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
            <ExternalLink size={16} /> Open Full Tab
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
