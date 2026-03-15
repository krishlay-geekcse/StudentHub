import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const getRegisteredAdmins = () => {
    try {
      const admins = JSON.parse(localStorage.getItem('studenthub_admins') || '[]');
      return Array.isArray(admins) ? admins : [];
    } catch {
      return [];
    }
  };

  useEffect(() => {
    // Force login page on every app start - users must authenticate each time
    // To restore persistent authentication, replace this with the commented code below

    const checkAuthStatus = () => {
      try {
        // Always clear authentication on app start to force login
        localStorage.removeItem('studenthub_user');
        setUser(null);
      } catch (error) {
        console.error('Error clearing auth status:', error);
      }
      setIsLoading(false);
    };

    /*
    // PERSISTENT AUTHENTICATION (restore this code to remember login sessions):
    const checkAuthStatus = () => {
      try {
        const storedUser = localStorage.getItem('studenthub_user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          if (userData.isAuthenticated) {
            setUser(userData);
          }
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        localStorage.removeItem('studenthub_user');
      }
      setIsLoading(false);
    };
    */

    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

      const userData = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        role: 'student',
        isAuthenticated: true,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${email}`
      };

      localStorage.setItem('studenthub_user', JSON.stringify(userData));
      setUser(userData);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const signup = async (userData) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

      const newUser = {
        id: Date.now(),
        name: userData.fullName,
        email: userData.email,
        college: userData.college,
        phone: userData.phone,
        role: 'student',
        isAuthenticated: true,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${userData.email}`
      };

      localStorage.setItem('studenthub_user', JSON.stringify(newUser));
      setUser(newUser);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Signup failed' };
    }
  };

  const adminRegister = async (adminData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 900));

      if (!adminData?.accessKey || adminData.accessKey !== 'STUDENTHUB_ADMIN_2026') {
        return { success: false, error: 'Invalid admin access key' };
      }

      const admins = getRegisteredAdmins();
      const existingAdmin = admins.find((admin) => admin.email.toLowerCase() === adminData.email.toLowerCase());
      if (existingAdmin) {
        return { success: false, error: 'Admin with this email already exists' };
      }

      const newAdmin = {
        id: `admin-${Date.now()}`,
        name: adminData.fullName,
        email: adminData.email,
        password: adminData.password,
        role: 'admin',
      };

      const updatedAdmins = [...admins, newAdmin];
      localStorage.setItem('studenthub_admins', JSON.stringify(updatedAdmins));

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Admin registration failed' };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      const admins = getRegisteredAdmins();
      const admin = admins.find((item) => item.email.toLowerCase() === email.toLowerCase());

      if (!admin || admin.password !== password) {
        return { success: false, error: 'Invalid admin credentials' };
      }

      const adminSession = {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin',
        isAuthenticated: true,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${admin.email}`
      };

      localStorage.setItem('studenthub_user', JSON.stringify(adminSession));
      setUser(adminSession);

      return { success: true };
    } catch {
      return { success: false, error: 'Admin login failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('studenthub_user');
    setUser(null);
  };

  const updateProfile = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      localStorage.setItem('studenthub_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isLoading,
    login,
    signup,
    adminRegister,
    adminLogin,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;