import React, { lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import { NavigationProvider } from './context/NavigationContext';
import Layout from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import NotFound from './pages/NotFound';
import { useAuth } from './hooks/useAuth';
import './App.css';

// Lazy load dashboard pages
const Home = lazy(() => import('./pages/Home'));
const Deposit = lazy(() => import('./pages/Deposit'));
const Cashout = lazy(() => import('./pages/Cashout'));
const Profile = lazy(() => import('./pages/Profile'));
const WhatsappUpload = lazy(() => import('./pages/WhatsappUpload'));
const UsersList = lazy(() => import('./pages/UsersList'));
const Package = lazy(() => import('./pages/Package'));
const TransferFunds = lazy(() => import('./pages/TransferFunds'));
const Favour = lazy(() => import('./pages/Favour'));
const DownloadApp = lazy(() => import('./pages/DownloadApp'));
const VerifiedSeller = lazy(() => import('./pages/VerifiedSeller'));
const Clearance = lazy(() => import('./pages/Clearance'));

/**
 * Protected Route component that requires authentication
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useAuth();
  
  if (state.loading) {
    return (
      <div className="min-h-screen bg-tesla-dark flex items-center justify-center">
        <div className="text-center">
          <div className="tesla-spinner mb-4"></div>
          <div className="text-white text-lg font-tesla">Loading Tesla Dashboard...</div>
        </div>
      </div>
    );
  }
  
  return state.isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

/**
 * Main App component - Entry point for the Tesla Dashboard application
 * Includes authentication provider, navigation routing, and layout components
 */
function App() {
  return (
    <AuthProvider>
      <NavigationProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Home />} />
              <Route path="deposit" element={<Deposit />} />
              <Route path="cashout" element={<Cashout />} />
              <Route path="whatsapp-upload" element={<WhatsappUpload />} />
              <Route path="users" element={<UsersList />} />
              <Route path="package" element={<Package />} />
              <Route path="profile" element={<Profile />} />
              <Route path="transfer" element={<TransferFunds />} />
              <Route path="favour" element={<Favour />} />
              <Route path="download" element={<DownloadApp />} />
              <Route path="verified-seller" element={<VerifiedSeller />} />
              <Route path="clearance" element={<Clearance />} />
            </Route>
            
            {/* Catch all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </NavigationProvider>
    </AuthProvider>
  );
}

export default App;
