import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

const AUTH_KEY = '@demo_app_user';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string, confirmPassword: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(AUTH_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch {
        // ignore
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (!email.trim() || !password) {
      return { success: false, error: 'Email and password required' };
    }
    // Mock: accept any non-empty credentials
    const u: User = {
      id: '1',
      name: email.split('@')[0],
      email: email.trim(),
    };
    setUser(u);
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(u));
    return { success: true };
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string, confirmPassword: string) => {
      if (!name.trim() || !email.trim() || !password) {
        return { success: false, error: 'All fields required' };
      }
      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters' };
      }
      if (password !== confirmPassword) {
        return { success: false, error: 'Passwords do not match' };
      }
      const u: User = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.trim(),
      };
      setUser(u);
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(u));
      return { success: true };
    },
    []
  );

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(AUTH_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
