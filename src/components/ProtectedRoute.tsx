import { useContext } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import type { Role } from '../types';

export default function ProtectedRoute({ allow }: { allow: Role[] }) {
  const { currentUser, bootstrapped } = useContext(DataContext);
  const location = useLocation();

  if (!bootstrapped) return null;

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (!allow.includes(currentUser.role)) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}