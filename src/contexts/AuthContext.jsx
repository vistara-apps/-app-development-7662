import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('essaycrafter_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock authentication
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setUser(mockUser);
    localStorage.setItem('essaycrafter_user', JSON.stringify(mockUser));
    return Promise.resolve(mockUser);
  };

  const signup = (email, password) => {
    // Mock signup
    return login(email, password);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('essaycrafter_user');
    localStorage.removeItem('essaycrafter_essays');
  };

  const upgradeSubscription = (tier) => {
    const updatedUser = {
      ...user,
      subscriptionTier: tier,
      updatedAt: new Date().toISOString()
    };
    setUser(updatedUser);
    localStorage.setItem('essaycrafter_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    login,
    signup,
    logout,
    upgradeSubscription,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}