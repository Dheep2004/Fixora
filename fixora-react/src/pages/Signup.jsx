import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { api } from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { homePath } from '../utils.js';

export default function Signup() {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [signingUp, setSigningUp] = useState(false);

  if (user) return <Navigate to={homePath(user.role)} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSigningUp(true);
    try {
      const newUser = await api.register(name, email, password, role);
      login(newUser);
      showToast(`Welcome, ${newUser.name}!`, 'success');
      navigate(homePath(newUser.role));
    } catch (err) {
      setError(err.message || 'Could not create account.');
      showToast('Signup failed. Please try again.', 'error');
    } finally {
      setSigningUp(false);
    }
  }

  return (
    <div className="login-page">
      <form className="card login-card" onSubmit={handleSubmit}>
        <div className="brand dark">
          <div className="logo"><img src="/fixora-logo.jpg" alt="Fixora logo" /></div>
          <div>Fixora<small>Complaint &amp; Maintenance</small></div>
        </div>

        <h2 style={{ fontSize: 18, marginBottom: 4 }}>Create an account</h2>
        <p className="muted" style={{ marginBottom: 14, fontSize: 13 }}>Join Fixora to report and track campus issues.</p>

        <label htmlFor="name">Full name</label>
        <input id="name" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" required placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="password">Password (min 6 chars)</label>
        <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />

        <label htmlFor="role">I am a</label>
        <div className="chips" style={{ marginTop: 6 }}>
          {['student', 'staff'].map((r) => (
            <span key={r}>
              <input type="radio" name="role" id={`role-${r}`} value={r} checked={role === r} onChange={() => setRole(r)} />
              <label htmlFor={`role-${r}`}>{r === 'student' ? 'Student' : 'Maintenance Staff'}</label>
            </span>
          ))}
        </div>

        {error && <p className="alert" style={{ marginTop: 14 }}>{error}</p>}
        <button className="btn primary" type="submit" disabled={signingUp}>
          {signingUp ? 'Creating account...' : 'Create account'}
        </button>
        <p className="muted" style={{ marginTop: 14, textAlign: 'center', fontSize: 13 }}>
          Already have an account? <Link to="/" style={{ color: 'var(--teal)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </form>
    </div>
  );
}