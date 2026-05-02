import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0) {
    const userRole = user.role?.toLowerCase();
    const allowed = allowedRoles.some(role => role.toLowerCase() === userRole);
    
    if (!allowed) {
      console.warn(`Access denied. User role: ${userRole}, Allowed roles:`, allowedRoles);
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
