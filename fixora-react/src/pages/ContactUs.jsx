import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { api } from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

export default function ContactUs() {
  const { user } = useAuth();
  const showToast = useToast();
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    try {
      await api.sendContact(name, email, subject, message);
      setSent(true);
      showToast('Your message has been sent successfully!', 'success');
      setName(''); setEmail(''); setSubject(''); setMessage('');
    } catch (err) {
      console.error(err);
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setSending(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0d9488 100%)',
        color: '#fff', padding: '40px 24px 60px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 12 }}>Contact Us</h1>
          <p style={{ fontSize: 16, color: '#cbd5e1', lineHeight: 1.6 }}>
            Have questions, feedback, or need support? We'd love to hear from you.
          </p>
        </div>
      </header>

      {/* Form */}
      <section style={{ maxWidth: 600, margin: '-30px auto 40px', padding: '0 24px', position: 'relative', zIndex: 2, width: '100%' }}>
        <div className="card" style={{ padding: 32 }}>
          {sent ? (
            <div className="empty-state">
              <div style={{ fontSize: 48 }}>✅</div>
              <b>Message sent!</b>
              <p className="muted">Thank you for reaching out. We'll get back to you soon.</p>
              <button className="btn primary" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Your name</label>
              <input id="name" required placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />

              <label htmlFor="email">Your email</label>
              <input id="email" type="email" required placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />

              <label htmlFor="subject">Subject</label>
              <input id="subject" placeholder="What's this about?" value={subject} onChange={(e) => setSubject(e.target.value)} />

              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" required placeholder="Tell us what you need..." value={message} onChange={(e) => setMessage(e.target.value)} />

              <button className="btn primary" type="submit" disabled={sending} style={{ width: '100%', marginTop: 18, padding: '12px' }}>
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact info cards */}
      <section style={{ maxWidth: 900, margin: '0 auto 60px', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {[
            { icon: '📧', title: 'Email', desc: 'support@fixora.college.edu' },
            { icon: '📞', title: 'Phone', desc: '+91 98765 43210' },
            { icon: '📍', title: 'Address', desc: 'College Campus, Block A, Room 101' },
            { icon: '⏰', title: 'Hours', desc: 'Mon - Fri, 9 AM - 5 PM' },
          ].map((c) => (
            <div key={c.title} className="card" style={{ textAlign: 'center', padding: 20 }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{c.icon}</div>
              <h3 style={{ fontSize: 15, marginBottom: 4 }}>{c.title}</h3>
              <p className="muted" style={{ fontSize: 13 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        marginTop: 'auto', padding: '32px 24px', textAlign: 'center',
        background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
        borderTop: '1px solid var(--line)', color: 'var(--muted)', fontSize: 13,
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
            <img src="/fixora-logo.jpg" alt="Fixora" style={{ width: 28, height: 30, objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, color: 'var(--navy)', fontSize: 16 }}>Fixora</span>
          </div>
          <p style={{ marginBottom: 8 }}>Campus Complaint &amp; Maintenance Management System</p>
          <p style={{ fontSize: 12, color: '#94a3b8' }}>
            &copy; 2026 Fixora. All rights reserved. | Built with ❤️ for educational institutions
          </p>
          <div style={{ marginTop: 12, display: 'flex', gap: 16, justifyContent: 'center', fontSize: 12 }}>
            <Link to="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Home</Link>
            <Link to="/login" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Login</Link>
            <Link to="/signup" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
