import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getStoredToken, setStoredToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAdminUsers = useCallback(async () => {
    try {
      const data = await api.listUsers();
      setUsers(data.users || []);
    } catch {
      setUsers([]);
    }
  }, []);

  // Hydrate active JWT session on app boot
  useEffect(() => {
    let active = true;
    async function hydrate() {
      const token = getStoredToken();
      if (!token) {
        if (active) setLoading(false);
        return;
      }
      try {
        const data = await api.me();
        if (!active) return;
        setCurrentUser(data.user);
        if (data.user?.role === 'admin') {
          await loadAdminUsers();
        }
      } catch {
        setStoredToken(null);
        if (active) {
          setCurrentUser(null);
          setUsers([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, [loadAdminUsers]);

  const login = useCallback(
    async (email, password) => {
      try {
        const data = await api.login(email, password);
        setStoredToken(data.token);
        setCurrentUser(data.user);
        if (data.user?.role === 'admin') {
          await loadAdminUsers();
        } else {
          setUsers([]);
        }
        return { ok: true, user: data.user };
      } catch (err) {
        return { ok: false, error: err.message || 'Unable to sign in.' };
      }
    },
    [loadAdminUsers]
  );

  const register = useCallback(async ({ name, email, phone, password }) => {
    try {
      const data = await api.register({ name, email, phone, password });
      setStoredToken(data.token);
      setCurrentUser(data.user);
      setUsers([]);
      return { ok: true, user: data.user };
    } catch (err) {
      return { ok: false, error: err.message || 'Unable to create account.' };
    }
  }, []);

  const logout = useCallback(() => {
    setStoredToken(null);
    setCurrentUser(null);
    setUsers([]);
  }, []);

  const value = {
    currentUser,
    users,
    loading,
    isAuthenticated: Boolean(currentUser),
    isAdmin: currentUser?.role === 'admin',
    login,
    register,
    logout,
    refreshUsers: loadAdminUsers,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
