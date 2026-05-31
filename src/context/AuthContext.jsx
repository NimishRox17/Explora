import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate user session from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('explora_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem('explora_user');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Mock login — simulates a network call.
   * Resolves with the user object on success.
   */
  const login = async ({ email, password, remember }) => {
    await new Promise((r) => setTimeout(r, 900)); // simulate latency

    // Mock credential check
    if (password.length < 6) {
      throw new Error('Invalid email or password.');
    }

    const userData = {
      id: 'usr_' + Math.random().toString(36).slice(2, 9),
      name: email.split('@')[0].replace(/[._]/g, ' '),
      email,
      avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(email)}`,
      createdAt: new Date().toISOString(),
    };

    setUser(userData);
    if (remember) {
      localStorage.setItem('explora_user', JSON.stringify(userData));
    } else {
      // Still save for session, but mark as non-persistent
      sessionStorage.setItem('explora_user', JSON.stringify(userData));
      localStorage.setItem('explora_user', JSON.stringify(userData));
    }
    return userData;
  };

  /**
   * Mock Google OAuth login.
   */
  const loginWithGoogle = async () => {
    await new Promise((r) => setTimeout(r, 800));

    const userData = {
      id: 'goog_' + Math.random().toString(36).slice(2, 9),
      name: 'Google User',
      email: 'user@gmail.com',
      avatar: `https://api.dicebear.com/8.x/initials/svg?seed=GoogleUser`,
      provider: 'google',
      createdAt: new Date().toISOString(),
    };

    setUser(userData);
    localStorage.setItem('explora_user', JSON.stringify(userData));
    return userData;
  };

  /**
   * Mock signup.
   */
  const signup = async ({ name, email, password }) => {
    await new Promise((r) => setTimeout(r, 1000));

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters.');
    }

    const userData = {
      id: 'usr_' + Math.random().toString(36).slice(2, 9),
      name,
      email,
      avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(name)}`,
      createdAt: new Date().toISOString(),
    };

    setUser(userData);
    localStorage.setItem('explora_user', JSON.stringify(userData));
    return userData;
  };

  /**
   * Mock forgot password — simulates sending an email.
   */
  const forgotPassword = async ({ email }) => {
    await new Promise((r) => setTimeout(r, 1000));
    if (!email.includes('@')) throw new Error('Please enter a valid email address.');
    return true;
  };

  /**
   * Mock reset password.
   */
  const resetPassword = async ({ password }) => {
    await new Promise((r) => setTimeout(r, 900));
    if (password.length < 8) throw new Error('Password must be at least 8 characters.');
    return true;
  };

  /**
   * Logout — clears state and storage.
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('explora_user');
    sessionStorage.removeItem('explora_user');
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    loginWithGoogle,
    signup,
    forgotPassword,
    resetPassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
