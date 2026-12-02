import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthToken } from '../api';

const STORAGE_KEY = 'foodcart.auth';
const AuthContext = createContext(null);

function loadSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.token && saved.user) {
      setAuthToken(saved.token);
      return saved;
    }
  } catch (err) {
    // Ignore unreadable saved data and start logged out
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);

  const logout = useCallback(() => {
    setAuthToken(null);
    localStorage.removeItem(STORAGE_KEY);
    setSession({ token: null, user: null });
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/login', { email, password });
    setAuthToken(data.token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, user: data.user }));
    setSession({ token: data.token, user: data.user });
    return data.user;
  }, []);

  const signup = useCallback(
    async (name, email, password) => {
      await api.post('/signup', { name, email, password });
      return login(email, password);
    },
    [login]
  );

  // An expired or rejected token means the saved login is no longer valid
  useEffect(() => {
    const id = api.interceptors.response.use(
      (response) => response,
      (error) => {
        const url = (error.config && error.config.url) || '';
        if (error.response && error.response.status === 401 && url !== '/login') {
          logout();
        }
        return Promise.reject(error);
      }
    );
    return () => api.interceptors.response.eject(id);
  }, [logout]);

  const value = useMemo(
    () => ({ user: session.user, login, signup, logout }),
    [session.user, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
