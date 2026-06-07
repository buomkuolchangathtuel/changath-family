import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import '../styles/layout.css';

const Navbar = () => {
  const { user, isAuthenticated, isMember, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isMember) {
      api.get('/notifications/unread-count')
        .then(({ data }) => setUnreadCount(data.count))
        .catch(() => {});
    }
  }, [isMember, location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-icon">🏘️</div>
          <div className="brand-text">
            <h1>changath family</h1>
            <span>changath family Information System</span>
          </div>
        </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          ☰
        </button>

        <ul className={`navbar-nav ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/announcements" onClick={() => setMenuOpen(false)}>Announcements</NavLink></li>
          {isMember && (
            <>
              <li><NavLink to="/report" onClick={() => setMenuOpen(false)}>Report Issue</NavLink></li>
              <li><NavLink to="/my-reports" onClick={() => setMenuOpen(false)}>My Reports</NavLink></li>
              <li>
                <NavLink to="/notifications" onClick={() => setMenuOpen(false)}>
                  Notifications
                  {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
                </NavLink>
              </li>
            </>
          )}
          {isAdmin && (
            <li><NavLink to="/admin" onClick={() => setMenuOpen(false)}>Admin Panel</NavLink></li>
          )}
        </ul>

        <div className="navbar-actions">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Member Login</Link>
              <Link to="/register" className="btn btn-accent btn-sm">Register</Link>
              <Link to="/admin/login" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                Admin
              </Link>
            </>
          ) : (
            <>
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                Hi, {user?.name?.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
