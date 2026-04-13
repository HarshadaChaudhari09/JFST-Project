import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Protected Route Component
 */
const ProtectedRoute = ({ children, requiredRole }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  React.useEffect(() => {
    if (!user.id) {
      navigate('/login');
      return;
    }

    if (requiredRole && user.role !== requiredRole) {
      navigate('/');
    }
  }, [user, requiredRole, navigate]);

  if (!user.id) return null;
  if (requiredRole && user.role !== requiredRole) return null;

  return children;
};

export default ProtectedRoute;
