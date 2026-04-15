/**
 * Auth Context for React
 * Manages authentication state globally across the app
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authUtils } from '../utils/authUtils';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = authUtils.getUser();
    const token = authUtils.getToken();

    if (storedUser && token) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token, user: userData } = response.data;

      authUtils.setToken(token);
      authUtils.setUser(userData);

      setUser(userData);
      setLoading(false); // Ensure loading is set to false after login
      return { success: true, user: userData };
    } catch (error) {
      setLoading(false);
      return {
        success: false,
        error: error.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      const { token, user: newUser } = response.data;

      authUtils.setToken(token);
      authUtils.setUser(newUser);

      setUser(newUser);
      setLoading(false); // Ensure loading is set to false after register
      return { success: true, user: newUser };
    } catch (error) {
      setLoading(false);
      return {
        success: false,
        error: error.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    authUtils.removeToken();
    authUtils.removeUser();
    setUser(null);
  };

  const updateProfile = async (updates) => {
    try {
      const response = await authAPI.getCurrentUser();
      const updatedUser = response.data;
      authUtils.setUser(updatedUser);
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Profile update failed'
      };
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user && authUtils.isAuthenticated(),
    login,
    register,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;
