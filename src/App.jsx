import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AcademicProvider } from './context/AcademicContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Semester5 } from './pages/Semester5';
import { Elective } from './pages/Elective';
import { AcademicCalendar } from './pages/AcademicCalendar';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AcademicProvider>
          <BrowserRouter>
            <Routes>
              {/* Standalone Authentication Page */}
              <Route path="/login" element={<Login />} />

              {/* Main Application Layout */}
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="semester-5" element={<Semester5 />} />
                <Route path="semesters" element={<Semester5 />} />
                <Route path="curriculum" element={<Semester5 />} />
                <Route path="calendar" element={<AcademicCalendar />} />
                <Route path="minor" element={<Navigate to="/" replace />} />
                <Route path="elective" element={<Elective />} />
                <Route path="performance" element={<AcademicCalendar />} />
                <Route path="settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </AcademicProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
