import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, UserRole } from '@/types';
import { currentUser as mockUser } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole, organization?: string) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('guest');

  const login = useCallback(async (_email: string, _password: string, selectedRole: UserRole) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const mockUserWithRole = { ...mockUser, role: selectedRole };
    setUser(mockUserWithRole);
    setRole(selectedRole);
  }, []);

  const signup = useCallback(async (name: string, _email: string, _password: string, selectedRole: UserRole, organization?: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email: _email,
      role: selectedRole,
      organization,
      joinedAt: new Date(),
    };
    setUser(newUser);
    setRole(selectedRole);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRole('guest');
  }, []);

  const switchRole = useCallback((newRole: UserRole) => {
    setRole(newRole);
    if (user) {
      setUser({ ...user, role: newRole });
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      role,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      switchRole,
    }}>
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
