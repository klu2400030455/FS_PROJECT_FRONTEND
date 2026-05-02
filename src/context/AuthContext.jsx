import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage or session)
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = (response) => {
    // Accept user object from backend response
    if (typeof response === 'object') {
      // Normalize role to lowercase for consistency
      const user = {
        id: response.id,
        name: response.name,
        email: response.email,
        role: response.role?.toLowerCase() || response.role
      };
      
      setUser(user);
      setToken(response.accessToken);
      
      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', response.accessToken);
      localStorage.setItem('role', user.role);
      
      return;
    }

    // Fallback for string role (backward compatibility)
    const userData = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: response.toLowerCase()
    };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('role', userData.role);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  };

  const getToken = () => token || localStorage.getItem('token');
  const getRole = () => user?.role || localStorage.getItem('role');

  const value = useMemo(() => ({
    user,
    token,
    login,
    logout,
    loading,
    getToken,
    getRole
  }), [user, token, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
};