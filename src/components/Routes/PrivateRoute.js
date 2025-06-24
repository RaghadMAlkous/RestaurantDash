import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    // لو مافي توكن، نعيد التوجيه للصفحة تسجيل الدخول
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
