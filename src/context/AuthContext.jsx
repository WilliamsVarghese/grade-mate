import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

const AUTH_STORAGE_KEY = 'grademate_auth_user_v1';

export const DEFAULT_USER = {
  name: 'Alex Morgan',
  email: 'alex.morgan@sahrdaya.ac.in',
  studentId: 'SCET-CS-22-045',
  college: 'Sahrdaya College of Engineering & Technology',
  department: 'Computer Science and Engineering',
  currentSemester: 'Semester 5',
  academicYear: '2024–2025',
  role: 'Student',
  avatar: 'AM',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to parse auth user:', e);
    }
    // Default logged-in student for instant access
    return DEFAULT_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!user;
  });

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
        setIsAuthenticated(true);
      } catch (e) {
        console.error('Failed to persist auth user:', e);
      }
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      setIsAuthenticated(false);
    }
  }, [user]);

  // Login method
  const login = useCallback(async ({ identifier, password, remember = true }) => {
    // Simulate short network delay for responsive UX
    await new Promise((resolve) => setTimeout(resolve, 600));

    let loggedInUser = { ...DEFAULT_USER };

    // If identifier is an email or student ID, adapt
    if (identifier && identifier.includes('@')) {
      loggedInUser.email = identifier.trim();
      const namePart = identifier.split('@')[0].replace('.', ' ');
      loggedInUser.name = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    } else if (identifier) {
      loggedInUser.studentId = identifier.trim().toUpperCase();
    }

    setUser(loggedInUser);
    setIsAuthenticated(true);
    return { success: true, user: loggedInUser };
  }, []);

  // Demo login
  const loginAsDemo = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    setUser(DEFAULT_USER);
    setIsAuthenticated(true);
    return { success: true, user: DEFAULT_USER };
  }, []);

  // Registration method
  const signup = useCallback(async (formData) => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newUser = {
      name: formData.name || 'Student',
      email: formData.email || 'student@sahrdaya.ac.in',
      studentId: formData.studentId || 'SCET-2026-001',
      college: formData.college || 'Sahrdaya College of Engineering & Technology',
      department: formData.department || 'Computer Science and Engineering',
      currentSemester: formData.semester || 'Semester 5',
      academicYear: '2024–2025',
      role: 'Student',
      avatar: (formData.name || 'S').slice(0, 2).toUpperCase(),
    };

    setUser(newUser);
    setIsAuthenticated(true);
    return { success: true, user: newUser };
  }, []);

  // Logout method
  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        loginAsDemo,
        signup,
        logout,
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
