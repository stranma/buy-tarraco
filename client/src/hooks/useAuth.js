import { useState, useEffect, createContext, useContext } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if we have a token
    const token = api.getToken();
    if (token) {
      // We have a token, user is "logged in"
      // In a real app, you'd validate the token with the server
      setUser({ token });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const result = await api.login(email, password);
    setUser(result.user);
    return result;
  };

  const register = async (email, password) => {
    const result = await api.register(email, password);
    setUser(result.user);
    return result;
  };

  const logout = () => {
    api.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
