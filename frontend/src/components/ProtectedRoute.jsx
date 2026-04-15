import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protected Route Component
 */
const ProtectedRoute = ({ children, requiredRole }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();

  React.useEffect(() => {
    if (loading) return; // Wait for auth state to load

    if (!isAuthenticated || !user) {
      navigate('/login');
      return;
    }

    if (requiredRole && user.role !== requiredRole) {
      navigate('/');
    }
  }, [user, isAuthenticated, requiredRole, navigate, loading]);

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!isAuthenticated || !user) return null;
  if (requiredRole && user.role !== requiredRole) return null;

  return children;
};

export default ProtectedRoute;
