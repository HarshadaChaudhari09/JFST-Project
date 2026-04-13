/**
 * Auth Context for React
 * Manages authentication state globally across the app
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import * as authUtils from '../utils/authUtils';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, authUtils.isAuthenticated()];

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
      const response = await api.auth.login(email, password);
      const { user, token, refreshToken } = response.data;

      authUtils.setToken(token);
      authUtils.setRefreshToken(refreshToken);
      authUtils.setUser(user);

      setUser(user);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.auth.register(userData);
      const { user, token, refreshToken } = response.data;

      authUtils.setToken(token);
      authUtils.setRefreshToken(refreshToken);
      authUtils.setUser(user);

      setUser(user);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    authUtils.clearAuth();
    setUser(null);
  };

  const updateProfile = async (updates) => {
    try {
      const response = await api.user.updateProfile(updates);
      const updatedUser = response.data;
      authUtils.setUser(updatedUser);
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Profile update failed'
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
