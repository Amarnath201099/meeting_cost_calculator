import { useState, useEffect, useCallback } from 'react';
import { meetingApi } from '../api/meetingApi';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize and check user session from existing persistent cookie on layout load
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Fetch past logs as an indirect handshake verification check
        await meetingApi.fetchHistory();
        const storedUser = localStorage.getItem('calc_user');
        if (storedUser) setUser(JSON.parse(storedUser));
      } catch (err) {
        // If cookie is invalid or expired, endpoint safely drops with 401
        localStorage.removeItem('calc_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = useCallback(async (email, password) => {
    setError(null);
    try {
      const userData = await meetingApi.login(email, password);
      setUser(userData);
      localStorage.setItem('calc_user', JSON.stringify(userData));
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setError(null);
    try {
      const userData = await meetingApi.register(name, email, password);
      setUser(userData);
      localStorage.setItem('calc_user', JSON.stringify(userData));
      return userData;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await meetingApi.logout();
    } catch (err) {
      console.error('Logout request failed on cluster endpoint', err);
    } finally {
      setUser(null);
      localStorage.removeItem('calc_user');
    }
  }, []);

  return { user, loading, error, login, register, logout, setError };
}