import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student } from '../types';

interface AuthContextType {
  user: Student | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, branch: string, year: string, subjects: string[], phoneNumber: string) => Promise<boolean>;
  onboard: (data: Student) => Promise<boolean>;
  updateProfile: (data: Student) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Student | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load initial state from localStorage
    const savedUser = localStorage.getItem('campusflow_user');
    const token = localStorage.getItem('campusflow_token');
    const onboardedStatus = localStorage.getItem('campusflow_onboarded');

    if (token && savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
      setIsOnboarded(onboardedStatus === 'true');
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // For demo purposes, we accept any valid looking email and password
    if (email && password.length >= 6) {
      const demoUser: Student = {
        name: email.split('@')[0].toUpperCase(),
        email: email,
        branch: 'Computer Science & Engineering',
        year: '3rd Year (Junior)',
        subjects: ['Database Systems', 'Cloud Computing', 'Artificial Intelligence', 'Software Engineering'],
        phoneNumber: '+91 98765 43210',
      };

      setUser(demoUser);
      setIsAuthenticated(true);
      
      // Let's check if they were onboarded before, otherwise default to onboarded for existing demo accounts
      const wasOnboarded = localStorage.getItem('campusflow_onboarded') !== 'false';
      setIsOnboarded(wasOnboarded);

      localStorage.setItem('campusflow_token', 'demo-jwt-token');
      localStorage.setItem('campusflow_user', JSON.stringify(demoUser));
      localStorage.setItem('campusflow_onboarded', String(wasOnboarded));
      setLoading(false);
      return true;
    }
    setLoading(false);
    return false;
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    branch: string,
    year: string,
    subjects: string[],
    phoneNumber: string
  ): Promise<boolean> => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newUser: Student = {
      name,
      email,
      branch,
      year,
      subjects,
      phoneNumber,
    };

    setUser(newUser);
    setIsAuthenticated(true);
    setIsOnboarded(true); // On registering, we collect all info so they are onboarded!

    localStorage.setItem('campusflow_token', 'demo-jwt-token');
    localStorage.setItem('campusflow_user', JSON.stringify(newUser));
    localStorage.setItem('campusflow_onboarded', 'true');
    setLoading(false);
    return true;
  };

  const onboard = async (data: Student): Promise<boolean> => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setUser(data);
    setIsOnboarded(true);
    localStorage.setItem('campusflow_user', JSON.stringify(data));
    localStorage.setItem('campusflow_onboarded', 'true');
    setLoading(false);
    return true;
  };

  const updateProfile = async (data: Student): Promise<boolean> => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setUser(data);
    localStorage.setItem('campusflow_user', JSON.stringify(data));
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setIsOnboarded(false);
    localStorage.removeItem('campusflow_token');
    localStorage.removeItem('campusflow_user');
    localStorage.removeItem('campusflow_onboarded');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isOnboarded,
        login,
        register,
        onboard,
        updateProfile,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
