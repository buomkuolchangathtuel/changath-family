import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('cis_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('cis_user');
      }
    }
    setLoading(false);
  }, []);

  const saveUser = (userData) => {
    localStorage.setItem('cis_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('cis_user');
    setUser(null);
  };

  const loginMember = async (email, password) => {
    const { data } = await api.post('/auth/member/login', { email, password });
    saveUser(data);
    return data;
  };

  const registerMember = async (formData) => {
    const { data } = await api.post('/auth/member/register', formData);
    saveUser(data);
    return data;
  };

  const loginAdmin = async (email, password) => {
    const { data } = await api.post('/auth/admin/login', { email, password });
    saveUser(data);
    return data;
  };

  const isAdmin = user?.role === 'admin';
  const isMember = user?.role === 'member';
  const isAuthenticated = !!user?.token;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        logout,
        loginMember,
        registerMember,
        loginAdmin,
        isAdmin,
        isMember,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
