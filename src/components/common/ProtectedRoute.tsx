import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';

interface ProtectedRouteProps {
  allowedRoles?: Role[];
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  allowedRoles,
  children,
}) => {
  const { isAuthenticated, user, role, getHomeRouteForRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !user) {
    // Preserve current location in state so user can be redirected after successful authentication
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If specific roles are required, verify user's role (admin retains cross-portal oversight)
  if (allowedRoles && allowedRoles.length > 0) {
    const effectiveRole = user.role || role;
    const isAuthorized = allowedRoles.includes(effectiveRole) || effectiveRole === 'admin';

    if (!isAuthorized) {
      // Redirect unauthorized user to their authorized home route
      return <Navigate to={getHomeRouteForRole(effectiveRole)} replace />;
    }
  }

  return children ? <>{children}</> : <Outlet />;
};
