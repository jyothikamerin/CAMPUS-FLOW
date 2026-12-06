import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Toaster } from 'sonner';

// Import All Pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { Tasks } from './pages/Tasks';
import { NoticeSummarizer } from './pages/NoticeSummarizer';
import { StudyBuddy } from './pages/StudyBuddy';
import { Automations } from './pages/Automations';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';
import { Loader } from './components/ui';

// --- ROUTE PROTECTION WRAPPERS ---

// Protected Route Guard
// Checks for:
// 1. Is user logged in? (If not, send to /login)
// 2. Is user onboarded? (If not, send to /onboarding unless they are going to onboarding)
const ProtectedRoute: React.FC<{ children: React.ReactNode; requiresOnboarding?: boolean }> = ({
  children,
  requiresOnboarding = true,
}) => {
  const { isAuthenticated, isOnboarded, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader size="lg" label="Restoring student session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiresOnboarding && !isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};

// Public Route Guard (prevents logged in users from seeing login/register)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isOnboarded, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader size="lg" label="Checking credentials..." />
      </div>
    );
  }

  if (isAuthenticated) {
    if (!isOnboarded) {
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// --- CORE APP WRAPPER ---
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        {/* Sonner Toaster configuration for beautiful notifications */}
        <Toaster 
          position="top-right" 
          richColors 
          theme="light" // Will adapt through tailwind dark selectors
          toastOptions={{
            style: {
              borderRadius: '20px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              padding: '12px 16px',
            }
          }}
        />
        
        <BrowserRouter>
          <Routes>
            {/* PUBLIC PATHS */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />

            {/* ONBOARDING PATH (No double layout needed) */}
            <Route
              path="/onboarding"
              element={
                <ProtectedRoute requiresOnboarding={false}>
                  <Onboarding />
                </ProtectedRoute>
              }
            />

            {/* PROTECTED SHELL PATHS */}
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Tasks />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/notice-summarizer"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <NoticeSummarizer />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/study-buddy"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <StudyBuddy />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/automations"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Automations />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Profile />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* 404 ROUTE */}
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
