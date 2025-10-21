import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { CircularProgress, Box } from '@mui/material';

const ProtectedRoute = ({ children, requiredRole = 'ADMIN' }) => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  // If role is required and user doesn't have it, redirect to appropriate page
  if (requiredRole && requiredRole !== undefined) {
    const userRole = user?.role;
    
    // Define role hierarchy
    const roleHierarchy = {
      CLIENT: 1,
      STAFF: 2,
      ADMIN: 3,
      SUPERADMIN: 4,
    };

    const userRoleLevel = roleHierarchy[userRole] || 0;
    const requiredRoleLevel = roleHierarchy[requiredRole] || 0;

    if (userRoleLevel < requiredRoleLevel) {
      // Redirect based on user's actual role
      if (userRole === 'CLIENT') {
        return <Navigate to="/user/dashboard" replace />;
      } else {
        return <Navigate to="/admin/dashboard" replace />;
      }
    }
  }

  return children;
};

export default ProtectedRoute; 