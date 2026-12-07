import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import authService from '../services/authService';

export const AuthContext = createContext();

/**
 * Decode JWT payload and verify it has not expired.
 */
const isTokenValid = (token) => {
  if (!token || typeof token !== 'string') return false;
  try {
    const payloadBase64 = token.split('.')[1];
    if (!payloadBase64) return false;
    const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(base64));
    if (!decoded.exp) return true;
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored && stored !== 'undefined' && stored !== 'null') {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && isTokenValid(parsed.token)) {
          setUser(parsed);
        } else {
          localStorage.removeItem('user');
        }
      }
    } catch (e) {
      console.error('Failed to parse user from localStorage', e);
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }

    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        const requestUrl = error.config?.url || '';
        if (error.response?.status === 401 && !requestUrl.includes('/api/auth/')) {
          authService.logout();
          setUser(null);
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(interceptor);
    };
  }, []);

  const register = async (userData) => {
    const res = await authService.register(userData);
    setUser(res);
  };

  const login = async (userData) => {
    const res = await authService.login(userData);
    setUser(res);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
