import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('st_token');
    if (stored) setToken(stored);
  }, []);

  const login = (tkn) => {
    localStorage.setItem('st_token', tkn);
    setToken(tkn);
    router.push('/films');
  };

  const logout = () => {
    localStorage.removeItem('st_token');
    setToken(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuth: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
