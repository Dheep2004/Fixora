import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import StatCards from '../components/StatCards.jsx';
import ComplaintsTable from '../components/ComplaintsTable.jsx';
import { api } from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

export default function StaffDashboard() {
  const { user } = useAuth();
  const showToast = useToast();
  const [available, setAvailable] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
    try {
      const [avail, all] = await Promise.all([api.getAvailableComplaints(), api.getComplaints()]);
      setAvailable(avail || []);
      setMyTasks((all || []).filter((c) => c.assignedTo === user.name));
    } catch (err) {
      console.error(err);
      showToast('Failed to load staff data', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, [user.name, showToast]);

  async function selfPick(id) {
    try {
      await api.selfAssign(id);
      showToast(`You picked up complaint ${id}`, 'success');
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to pick up complaint', 'error');
    }
  }

  if (loading) return <Layout title="Staff Dashboard" subtitle="Loading your tasks..." />;

  const active = myTasks.filter((c) => c.status !== 'Resolved').length;
  const resolved = myTasks.filter((c) => c.status === 'Resolved').length;

  return (
    <Layout title="Maintenance Staff Dashboard" subtitle="Your assigned tasks and available issues">
      <StatCards
        items={[
          { label: 'My tasks', value: myTasks.length },
          { label: 'Active', value: active, color: '#1e40af' },
          { label: 'Resolved', value: resolved, color: '#166534' },
          { label: 'Available to pick', value: available.length, color: '#92400e' },
        ]}
      />

      {myTasks.length > 0 && (
        <section className="card">
          <div className="card-row">
            <h2>My assigned tasks</h2>
          </div>
          <ComplaintsTable list={myTasks} />
        </section>
      )}

      <section className="card">
        <div className="card-row">
          <h2>Available issues to self-pick</h2>
        </div>
        {available.length === 0 ? (
          <p className="muted">No available issues right now. Check back later.</p>
        ) : (
          <table>
            <thead><tr><th>ID</th><th>ISSUE</th><th>LOCATION</th><th>PRIORITY</th><th>STATUS</th><th>ACTION</th></tr></thead>
            <tbody>
              {available.map((c) => (
                <tr key={c.id}>
                  <td><Link to={`/complaint/${c.id}`}>{c.id}</Link></td>
                  <td>{c.title}</td>
                  <td>{c.location}</td>
                  <td><span className={`badge ${c.priority.toLowerCase()}`}>{c.priority}</span></td>
                  <td><span className="badge pending">{c.status}</span></td>
                  <td>
                    <button className="btn primary" onClick={() => selfPick(c.id)}>Pick up</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </Layout>
  );
}
