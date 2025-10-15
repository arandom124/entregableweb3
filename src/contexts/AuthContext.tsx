import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  requestPasswordReset: (email: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database in localStorage
const USERS_KEY = 'app_users';
const SESSION_KEY = 'app_session';

// Initialize with a default user
const initializeUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    const defaultUsers = [
      { email: 'admin@example.com', password: 'admin123', name: 'Administrador' },
      { email: 'user@example.com', password: 'user123', name: 'Usuario Demo' }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    initializeUsers();
    // Check for existing session
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      setUser(JSON.parse(session));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const foundUser = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (foundUser) {
      const userData = { email: foundUser.email, name: foundUser.name };
      setUser(userData);
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
      toast.success('Sesión iniciada correctamente');
      navigate('/dashboard');
      return true;
    } else {
      toast.error('Credenciales inválidas');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    toast.success('Sesión cerrada');
    navigate('/auth');
  };

  const requestPasswordReset = (email: string) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const foundUser = users.find((u: any) => u.email === email);
    
    if (foundUser) {
      toast.success('¡Recuperación exitosa!', {
        description: `Tu contraseña es: ${foundUser.password}`,
        duration: 10000, // Mostrar por 10 segundos
        closeButton: true,
      });
    } else {
      toast.error('Correo no encontrado');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        requestPasswordReset,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
