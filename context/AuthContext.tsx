
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ekma_auth') === 'true';
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('ekma_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    if (email === 'admin@ekma.gov.gh' && password === 'password123') {
      const mockUser: User = {
        id: 'admin-1',
        name: 'EKMA Administrator',
        email: 'admin@ekma.gov.gh',
        role: 'Administrator',
        joinedAt: '2021-01-01',
        avatar: 'https://ui-avatars.com/api/?name=EKMA+Admin&background=cc00cc&color=fff'
      };
      
      setIsAuthenticated(true);
      setUser(mockUser);
      localStorage.setItem('ekma_auth', 'true');
      localStorage.setItem('ekma_user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('ekma_auth');
    localStorage.removeItem('ekma_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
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
