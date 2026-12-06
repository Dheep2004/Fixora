import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { homePath } from '../utils.js';

// Route guard: only renders children if the user is authenticated.
// If `role` is provided, also checks the user's role matches (admin-only pages).
// Unauthenticated users are redirected to login; wrong-role users go to their own dashboard.
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={homePath(user.role)} replace />;
  return children;
}
