import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // LocalStorage se logged-in user ka data load karna
  const [userInfo, setUserInfo] = useState(() => {
    const localUser = localStorage.getItem('userInfo');
    return localUser ? JSON.parse(localUser) : null;
  });

  // Login Function
  const login = (data) => {
    setUserInfo(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
  };

  // Logout Function
  const logout = () => {
    setUserInfo(null);
    localStorage.removeItem('userInfo');
    localStorage.removeItem('cartItems'); // Optional: Logout par cart clear karna
  };

  return (
    <AuthContext.Provider value={{ userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);