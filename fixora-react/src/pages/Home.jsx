import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { homePath } from '../utils.js';

export default function Home() {
  const { user } = useAuth();

  if (user) {
    window.location.href = homePath(user.role);
    return null;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero - compact */}
      <header style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #0d9488 100%)',
        color: '#fff', padding: '40px 24px 50px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/fixora-logo.jpg" alt="Fixora" style={{ width: 34, height: 36, objectFit: 'contain' }} />
            </div>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>Fixora</span>
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>
            Campus complaint &amp; maintenance management
          </h1>
          <p style={{ fontSize: 15, color: '#cbd5e1', maxWidth: 500, margin: '0 auto 24px', lineHeight: 1.5 }}>
            Report issues, track progress, and resolve campus maintenance problems — all in one place.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn primary" style={{ padding: '12px 24px', fontSize: 14, borderRadius: 8 }}>Get started</Link>
            <Link to="/login" className="btn" style={{ padding: '12px 24px', fontSize: 14, borderRadius: 8, color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Sign in</Link>
          </div>
        </div>
      </header>

      {/* Features - compact */}
      <section style={{ maxWidth: 960, margin: '-24px auto 40px', padding: '0 20px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {[
            { title: 'Report Issues', desc: 'Submit complaints with photos and location details.', icon: '📝' },
            { title: 'Track Progress', desc: 'Follow your complaint from submission to resolution.', icon: '📊' },
            { title: 'Staff Assignment', desc: 'Admins assign issues to the right personnel instantly.', icon: '🔧' },
            { title: 'Analytics', desc: 'Spot recurring problems and generate reports.', icon: '📈' },
          ].map((f) => (
            <div key={f.title} className="card" style={{ padding: 18, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
              <h3 style={{ fontSize: 15, marginBottom: 4, color: 'var(--navy)' }}>{f.title}</h3>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.5, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works - compact */}
      <section style={{ maxWidth: 760, margin: '0 auto 40px', padding: '0 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 20, marginBottom: 6 }}>How it works</h2>
        <p className="muted" style={{ marginBottom: 20, fontSize: 13 }}>Three simple steps to get campus issues resolved faster.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {[
            { step: '1', title: 'Submit', desc: 'Describe the issue, pick a category, add location.' },
            { step: '2', title: 'Assign', desc: 'Admin reviews, sets priority, assigns staff.' },
            { step: '3', title: 'Resolve', desc: 'Staff works on it, updates status, you track live.' },
          ].map((s) => (
            <div key={s.step} className="card" style={{ padding: 18 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), #14b8a6)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, margin: '0 auto 8px' }}>{s.step}</div>
              <h3 style={{ fontSize: 14, marginBottom: 4 }}>{s.title}</h3>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.5, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: 'auto', padding: '24px', textAlign: 'center', color: 'var(--muted)', fontSize: 12, borderTop: '1px solid var(--line)', background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)' }}>
        <div style={{ maxWidth: 500, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <img src="/fixora-logo.jpg" alt="Fixora" style={{ width: 24, height: 26, objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 14 }}>Fixora</span>
          </div>
          <p style={{ marginBottom: 6 }}>Campus Complaint &amp; Maintenance Management System</p>
          <p style={{ color: '#94a3b8' }}>&copy; 2026 Fixora. All rights reserved.</p>
          <div style={{ marginTop: 8, display: 'flex', gap: 14, justifyContent: 'center' }}>
            <Link to="/contact" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Contact</Link>
            <Link to="/login" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Login</Link>
            <Link to="/signup" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
