import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import Badge from '../components/Badge.jsx';
import { api } from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

const STEPS = ['Submitted', 'Assigned', 'In progress', 'Resolved', 'Feedback'];

function stepsDone(c) {
  if (c.status === 'Resolved') return 4;
  if (c.status === 'In progress') return 3;
  return c.assignedTo ? 2 : 1;
}

export default function TrackComplaint() {
  const { user } = useAuth();
  const { id } = useParams();
  const complaintId = id;
  const showToast = useToast();

  const [complaint, setComplaint] = useState(undefined);
  const [staffList, setStaffList] = useState([]);
  const [staff, setStaff] = useState('');
  const [commentText, setCommentText] = useState('');
  const [newComments, setNewComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priority, setPriority] = useState('');

  const load = useCallback(async () => {
    if (!complaintId) {
      setComplaint(null);
      setLoading(false);
      return;
    }
    try {
      const data = await api.getComplaint(complaintId);
      setComplaint(data);
      if (data) {
        if (data.assignedTo) setStaff(data.assignedTo);
        setPriority(data.priority);
      }
    } catch (err) {
      console.error(err);
      showToast('Complaint not found', 'error');
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  }, [complaintId, showToast]);

  useEffect(() => {
    load();
    api.getStaff().then(setStaffList).catch(() => setStaffList([]));
  }, [load]);

  async function assign() {
    if (!staff) { showToast('Please select a staff member', 'error'); return; }
    try {
      await api.assignStaff(complaint.id, staff);
      showToast(`Complaint assigned to ${staff}`, 'success');
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to assign staff', 'error');
    }
  }

  async function setStatus(nextStatus) {
    try {
      await api.updateStatus(complaint.id, nextStatus);
      showToast(`Status updated to ${nextStatus}`, 'success');
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to update status', 'error');
    }
  }

  async function escalate() {
    try {
      await api.escalate(complaint.id);
      showToast('Complaint escalated to High priority', 'success');
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to escalate', 'error');
    }
  }

  async function changePriority() {
    if (!priority) return;
    try {
      await api.updatePriority(complaint.id, priority);
      showToast(`Priority changed to ${priority}`, 'success');
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to change priority', 'error');
    }
  }

  async function selfPick() {
    try {
      await api.selfAssign(complaint.id);
      showToast('You picked up this complaint', 'success');
      load();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to pick up', 'error');
    }
  }

  function addComment(event) {
    event.preventDefault();
    if (!commentText.trim()) return;
    setNewComments([...newComments, { author: user.name, text: commentText }]);
    setCommentText('');
  }

  if (loading) return <Layout title="Complaint" subtitle="Loading..." />;
  if (complaint === null || !complaintId) return <Layout title="Complaint" subtitle="Complaint not found." />;

  const done = stepsDone(complaint);
  const comments = [...(complaint.comments || []), ...newComments];
  const isStaff = user.role === 'staff';
  const isAdmin = user.role === 'admin';

  return (
    <Layout title={`Complaint ${complaint.id}`} subtitle={`${complaint.title} · ${complaint.location}`}>
      <div className="columns">
        <section className="card col-main">
          <div className="card-row">
            <h2>Status timeline</h2>
            <Badge text={complaint.status} /> <Badge text={complaint.priority} />
          </div>
          {STEPS.map((name, i) => (
            <div className={`step ${i < done ? 'done' : ''}`} key={name}>
              <div className="dot">{i + 1}</div>
              <div>{name}</div>
            </div>
          ))}
        </section>

        <div className="col-side">
          <section className="card">
            <h2>Details</h2>
            <p className="muted">
              Category: {complaint.category}<br />
              Reported by: {complaint.reportedBy}<br />
              Assigned to: {complaint.assignedTo || 'Unassigned'}
            </p>

            {isAdmin && (
              <>
                <label htmlFor="staff">Assign to</label>
                <select id="staff" value={staff} onChange={(e) => setStaff(e.target.value)}>
                  <option value="">-- Select staff --</option>
                  {staffList.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.name} ({s.trade})
                    </option>
                  ))}
                </select>
                <div className="card-row" style={{ marginTop: 12 }}>
                  <button className="btn primary" onClick={assign} disabled={!staff}>Assign staff</button>
                  {complaint.status !== 'Resolved' && (
                    <button className="btn outline" onClick={() => setStatus('Resolved')}>Mark resolved</button>
                  )}
                  <button className="btn danger" onClick={escalate}>Escalate</button>
                </div>

                <label htmlFor="priority" style={{ marginTop: 12 }}>Change priority</label>
                <div className="card-row">
                  <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  <button className="btn outline" onClick={changePriority} disabled={priority === complaint.priority}>Update</button>
                </div>
              </>
            )}

            {isStaff && !complaint.assignedTo && complaint.status === 'Pending' && (
              <div className="card-row" style={{ marginTop: 12 }}>
                <button className="btn primary" onClick={selfPick}>Pick up this issue</button>
              </div>
            )}

            {isStaff && complaint.assignedTo && complaint.status !== 'Resolved' && (
              <div className="card-row" style={{ marginTop: 12 }}>
                <button className="btn outline" onClick={() => setStatus('Resolved')}>Mark resolved</button>
              </div>
            )}
          </section>

          <section className="card">
            <h2>Updates and comments</h2>
            {comments.length === 0 && <p className="muted empty-state" style={{ padding: 12, textAlign: 'left' }}>No updates yet.</p>}
            {comments.map((m, i) => (
              <p key={i}><b>{m.author}:</b> <span className="muted">{m.text}</span></p>
            ))}
            <form onSubmit={addComment}>
              <input placeholder="Add a comment and press Enter" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
            </form>
          </section>
        </div>
      </div>
    </Layout>
  );
}
