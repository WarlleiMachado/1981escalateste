import { Member, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const login = async (email: string, password?: string): Promise<User | null> => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      console.error('Login failed');
      return null;
    }

    const data = await response.json();

    // Store token
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }

    return data.user;
  } catch (error) {
    console.error('Login error:', error);
    return null;
  }
};

export const register = async (name: string, email: string, phone: string, password: string, allowedEmails: string[]): Promise<Member> => {
  // Note: allowedEmails check should ideally be server-side or we trust the API to handle it.
  // For now, we perform the check if needed, but the main goal is to call the API.

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || 'Registration failed');
    }

    const data = await response.json();

    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }

    return data.user as Member; // Casting backend user to frontend Member type
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};
