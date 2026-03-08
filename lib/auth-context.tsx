'use client';

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { User } from './types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: () => Promise<User>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo purposes
const MOCK_USERS: User[] = [
  { id: '1', email: 'employee@company.com', name: 'John Employee', role: 'EMPLOYEE', avatar: 'JE' },
  { id: '2', email: 'teamlead@company.com', name: 'Sarah Lead', role: 'TEAM_LEAD', avatar: 'SL' },
  { id: '3', email: 'manager@company.com', name: 'Mike Manager', role: 'MANAGER', avatar: 'MM' },
  { id: '4', email: 'projecthead@company.com', name: 'Diana Head', role: 'PROJECT_HEAD', avatar: 'DH' },
];

const AUTH_STORAGE_KEY = 'approval_workflow_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (): Promise<User> => {
    setIsLoading(true);
    // Simulate OAuth login delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    // For demo, randomly select a user role or use the first one
    const randomUser = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
    setUser(randomUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(randomUser));
    setIsLoading(false);
    return randomUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
