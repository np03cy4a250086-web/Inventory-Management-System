import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loginAdmin } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('bakery_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('bakery_token'));

  useEffect(() => {
    if (token) localStorage.setItem('bakery_token', token);
    else localStorage.removeItem('bakery_token');
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem('bakery_user', JSON.stringify(user));
    else localStorage.removeItem('bakery_user');
  }, [user]);

  const login = useCallback(async (username, password) => {
    const data = await loginAdmin({ username, password });
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
