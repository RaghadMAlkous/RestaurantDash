// src/contexts/UserContext.jsx
import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    email: localStorage.getItem('user_email') || '',
    adminData: JSON.parse(localStorage.getItem('adminData')) || null,
  });

  useEffect(() => {
    // تحديث localStorage عند تغير user
    if (user.email) localStorage.setItem('user_email', user.email);
    if (user.adminData) localStorage.setItem('adminData', JSON.stringify(user.adminData));
  }, [user]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
