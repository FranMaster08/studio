'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { clearAuthData, getAuthToken, getAuthUser, saveAuthData } from '@/lib/auth';
import type { AuthUserDto, LoginResponseDto, MeResponseDto } from '@/lib/definitions';
import { api } from '@/lib/api';

interface AuthContextType {
  user: AuthUserDto | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginResponseDto) => void;
  logout: () => void;
  reloadUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUserDto | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const logout = useCallback(() => {
    clearAuthData();
    setUser(null);
    setToken(null);
    router.push('/login');
  }, [router]);

  const reloadUser = useCallback(async () => {
    try {
      const me = await api.get<MeResponseDto>('/auth/me');
      setUser(me);
    } catch (error) {
      console.error('Failed to reload user, logging out.', error);
      logout();
    }
  }, [logout]);


  useEffect(() => {
    const initAuth = async () => {
      const storedToken = getAuthToken();
      if (storedToken) {
        setToken(storedToken);
        try {
          const me = await api.get<MeResponseDto>('/auth/me');
          setUser(me);
        } catch (error) {
          console.error('Session validation failed, logging out.', error);
          logout();
        }
      }
      setIsLoading(false);
    };
    initAuth();
  }, [logout]);

  const login = (data: LoginResponseDto) => {
    saveAuthData(data);
    setUser(data.user);
    setToken(data.access_token);
    router.push('/dashboard');
  };
  
  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
    reloadUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
