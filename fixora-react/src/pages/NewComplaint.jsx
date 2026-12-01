import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import Badge from '../components/Badge.jsx';
import { api } from '../api/api.js';
import { CATEGORIES } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { suggestPriority } from '../utils.js';

export default function NewComplaint() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const showToast = useToast();

  const [form, setForm] = useState({ category: CATEGORIES[0], block: '', room: '', title: '', description: '' });
  const [photos, setPhotos] = useState([]);
  const [duplicate, setDuplicate] = useState(null);
  const [submittedId, setSubmittedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Updates one field of the form
  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  // Priority suggested live from the title and description
  const priority = suggestPriority(form.title + ' ' + form.description);

  // Warn if the same place already has an open complaint
  async function checkDuplicate() {
    if (!form.block.trim() || !form.room.trim()) { setDuplicate(null); return; }
    try {
      const match = await api.checkDuplicate(`${form.room.trim()}, ${form.block.trim()}`);
      setDuplicate(match);
    } catch {
      setDuplicate(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;

    setSubmitting(true);
    try {
      const complaint = await api.createComplaint({
        title: form.title,
        description: form.description,
        category: form.category,
        location: `${form.room}, ${form.block}`,
        priority,
        reportedBy: user.name,
        photos,
      });
      setSubmittedId(complaint.id);
      showToast(`Complaint ${complaint.id} submitted successfully`, 'success');
      setTimeout(() => navigate('/student'), 1500);
    } catch (err) {
      console.error(err);
      showToast('Failed to submit complaint. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  // Handle photo selection with preview count
  function handlePhotos(event) {
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (files.length > 3) {
      showToast('Maximum 3 photos allowed', 'error');
      return;
    }
    setPhotos(files);
  }

  return (
    <Layout title="Submit a Complaint" subtitle="Tell us what is wrong and where">
      <div className="columns">
        <form className="card col-main" onSubmit={handleSubmit}>
          <div>Category</div>
          <div className="chips">
            {CATEGORIES.map((name, i) => (
              <span key={name}>
                <input type="radio" name="category" id={`cat-${i}`} value={name}
                  checked={form.category === name} onChange={update('category')} />
                <label htmlFor={`cat-${i}`}>{name}</label>
              </span>
            ))}
          </div>

          <div className="form-row">
            <div>
              <label htmlFor="block">Block / Building</label>
              <input id="block" required placeholder="Block A" value={form.block}
                onChange={update('block')} onBlur={checkDuplicate} />
            </div>
            <div>
              <label htmlFor="room">Room / Area</label>
              <input id="room" required placeholder="Lab 3" value={form.room}
                onChange={update('room')} onBlur={checkDuplicate} />
            </div>
          </div>

          <label htmlFor="title">Issue title</label>
          <input id="title" required placeholder="Switchboard sparking near the door" value={form.title} onChange={update('title')} />

          <label htmlFor="description">Description</label>
          <textarea id="description" rows="4" required value={form.description} onChange={update('description')} />

          <label htmlFor="photos">Photos (optional, max 3)</label>
          <input id="photos" type="file" accept="image/*" multiple onChange={handlePhotos} />
          {photos.length > 0 && <p className="muted">{photos.length} photo(s) selected</p>}

          <div className="card-row" style={{ marginTop: 18 }}>
            <span className="muted">Auto-suggested priority:</span> <Badge text={priority} />
            <span style={{ marginLeft: 'auto' }} />
            <button className="btn primary" type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit complaint'}
            </button>
          </div>
          {submittedId && <p className="success">Complaint {submittedId} submitted. Redirecting to your dashboard...</p>}
        </form>

        <div className="col-side">
          {duplicate && (
            <section className="alert">
              <b>Similar complaint found</b>
              <p>{duplicate.id} "{duplicate.title}" is already {duplicate.status}. Follow it instead of filing a duplicate.</p>
              <Link to={`/complaint/${duplicate.id}`}><b>View {duplicate.id}</b></Link>
            </section>
          )}
          <section className="card">
            <h2>Tips</h2>
            <p className="muted">Add the exact room and a clear photo so maintenance can find the problem quickly.
              Words like "spark", "leak" or "fire" raise the priority automatically.</p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
