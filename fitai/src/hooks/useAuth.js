import { useState, useCallback } from 'react';

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('fitai_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((userData) => {
    const u = { ...userData, token: btoa(userData.email + Date.now()), loggedInAt: Date.now() };
    localStorage.setItem('fitai_user', JSON.stringify(u));
    setUser(u);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('fitai_user');
    setUser(null);
  }, []);

  return { user, login, logout };
}
