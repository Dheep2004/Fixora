import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Wraps every logged-in page with a shared sidebar + page header.
// Handles mobile sidebar toggle via state + overlay.
export default function Layout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (window.innerWidth <= 800) setSidebarOpen(false);
  }, [location.pathname]);

  const isMobile = window.innerWidth <= 800;
  const links = user.role === 'admin' ? NAV.admin : NAV.student;

  return (
    <div className="app" style={{ position: 'relative' }}>
      {/* Mobile menu toggle button (top-left) */}
      {isMobile && (
        <button className="menu-toggle" onClick={() => setSidebarOpen((o) => !o)}>
          {sidebarOpen ? '✕ Close' : '☰ Menu'}
        </button>
      )}

      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div className={`overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand" style={{ cursor: 'pointer' }}>
          <div className="logo"><img src="/fixora-logo.jpg" alt="Fixora logo" /></div>
          <div>
            Fixora<small>Complaint &amp; Maintenance</small>
          </div>
        </div>

        <nav className="nav">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => { if (isMobile) setSidebarOpen(false); }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="user">
          Signed in as
          <b>{user.name}</b>
          <span>{user.roleLabel}</span>
          <button className="btn" onClick={logout}>Log out</button>
        </div>
      </aside>

      <main className="main">
        <div className="page-header">
          <div>
            <h1>{title}</h1>
            <div className="muted">{subtitle}</div>
          </div>
          <div className="spacer" />
          <div className="avatar" title={user.name}>{user.name[0]}</div>
        </div>
        {children}
        <footer style={{ marginTop: 'auto', paddingTop: 16, textAlign: 'center', color: 'var(--muted)', fontSize: 12, borderTop: '1px solid var(--line)' }}>
          <span>&copy; 2026 Fixora — Campus Complaint &amp; Maintenance Management. All rights reserved.</span>
        </footer>
      </main>
    </div>
  );
}

const NAV = {
  student: [
    { label: 'Dashboard', to: '/student', end: true },
    { label: 'New Complaint', to: '/student/new' },
    { label: 'Track Complaint', to: '/complaint' },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin', end: true },
    { label: 'Complaint Details', to: '/complaint' },
    { label: 'Maintenance Staff', to: '/admin/staff' },
    { label: 'Reports & Analytics', to: '/admin/reports' },
  ],
};
