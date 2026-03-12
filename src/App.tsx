import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/ui/custom/Navbar';
import { LandingPage } from '@/pages/LandingPage';
import { AuthPage } from '@/pages/AuthPage';
import { DonorDashboard } from '@/pages/DonorDashboard';
import { NGOMarketplace } from '@/pages/NGOMarketplace';
import { VolunteerTaskBoard } from '@/pages/VolunteerTaskBoard';
import { ProfilePage } from '@/pages/ProfilePage';
import type { UserRole } from '@/types';

// Protected Route Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Page Transition Wrapper
const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
};

// App Routes
const AppRoutes: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PageTransition>
                <LandingPage />
              </PageTransition>
            }
          />
          <Route
            path="/auth"
            element={
              <PageTransition>
                <AuthPage />
              </PageTransition>
            }
          />

          {/* Donor Routes */}
          <Route
            path="/donor/dashboard"
            element={
              <ProtectedRoute allowedRoles={['donor']}>
                <PageTransition>
                  <DonorDashboard />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/donor/donations"
            element={
              <ProtectedRoute allowedRoles={['donor']}>
                <PageTransition>
                  <DonorDashboard />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          {/* NGO Routes */}
          <Route
            path="/ngo/marketplace"
            element={
              <ProtectedRoute allowedRoles={['ngo']}>
                <PageTransition>
                  <NGOMarketplace />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/ngo/claims"
            element={
              <ProtectedRoute allowedRoles={['ngo']}>
                <PageTransition>
                  <NGOMarketplace />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          {/* Volunteer Routes */}
          <Route
            path="/volunteer/tasks"
            element={
              <ProtectedRoute allowedRoles={['volunteer']}>
                <PageTransition>
                  <VolunteerTaskBoard />
                </PageTransition>
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/deliveries"
            element={
              <ProtectedRoute allowedRoles={['volunteer']}>
                <PageTransition>
                  <VolunteerTaskBoard />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          {/* Profile Route (All authenticated users) */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <PageTransition>
                  <ProfilePage />
                </PageTransition>
              </ProtectedRoute>
            }
          />

          {/* Impact Page (Public) */}
          <Route
            path="/impact"
            element={
              <PageTransition>
                <LandingPage />
              </PageTransition>
            }
          />

          {/* Catch all - 404 */}
          <Route
            path="*"
            element={
              <PageTransition>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                    <p className="text-gray-600 mb-6">Page not found</p>
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-600 transition-colors"
                    >
                      Go Home
                    </a>
                  </div>
                </div>
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
