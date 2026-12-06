import api from './api';
import { Student } from '../types';

export const authService = {
  async login(email: string, password: string) {
    try {
      const response = await api.post('/login', { email, password });
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, using demo fallback for login.', error);
      // Fallback response for demo
      return {
        token: 'demo-jwt-token',
        user: {
          name: email.split('@')[0].toUpperCase(),
          email,
          branch: 'Computer Science & Engineering',
          year: '3rd Year (Junior)',
          subjects: ['Database Systems', 'Cloud Computing', 'Artificial Intelligence', 'Software Engineering'],
          phoneNumber: '+91 98765 43210',
        },
      };
    }
  },

  async register(data: any) {
    try {
      const response = await api.post('/register', data);
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, using demo fallback for register.', error);
      return {
        token: 'demo-jwt-token',
        user: {
          name: data.name,
          email: data.email,
          branch: data.branch || 'Computer Science & Engineering',
          year: data.year || '3rd Year (Junior)',
          subjects: data.subjects || [],
          phoneNumber: data.phoneNumber || '',
        },
      };
    }
  },

  async getProfile() {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      const savedUser = localStorage.getItem('campusflow_user');
      return savedUser ? JSON.parse(savedUser) : null;
    }
  },

  async updateProfile(data: Student) {
    try {
      const response = await api.put('/profile', data);
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, updated locally.', error);
      return data;
    }
  }
};
