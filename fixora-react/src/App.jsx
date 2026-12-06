import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import NewComplaint from './pages/NewComplaint.jsx';
import TrackComplaint from './pages/TrackComplaint.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminStaff from './pages/AdminStaff.jsx';
import AdminReports from './pages/AdminReports.jsx';
import ContactUs from './pages/ContactUs.jsx';
import StaffDashboard from './pages/StaffDashboard.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<ContactUs />} />

      {/* Student / faculty */}
      <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/new" element={<ProtectedRoute role="student"><NewComplaint /></ProtectedRoute>} />

      {/* Both roles */}
      <Route path="/complaint" element={<ProtectedRoute><TrackComplaint /></ProtectedRoute>} />
      <Route path="/complaint/:id" element={<ProtectedRoute><TrackComplaint /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/staff" element={<ProtectedRoute role="admin"><AdminStaff /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute role="admin"><AdminReports /></ProtectedRoute>} />

      {/* Staff */}
      <Route path="/staff" element={<ProtectedRoute role="staff"><StaffDashboard /></ProtectedRoute>} />
      <Route path="/staff/available" element={<ProtectedRoute role="staff"><StaffDashboard /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
