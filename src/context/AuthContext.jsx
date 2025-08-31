import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('demo_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    // Placeholder for real Google OAuth; mocking a user
    await new Promise(r => setTimeout(r, 500));
    const mockUser = { id: 'u1', name: 'John Doe', email: 'john@example.com', avatar: 'https://i.pravatar.cc/40' };
    localStorage.setItem('demo_user', JSON.stringify(mockUser));
    setUser(mockUser);
    setLoading(false);
  };

  const signOut = () => {
    localStorage.removeItem('demo_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, signInWithGoogle, signOut }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}



