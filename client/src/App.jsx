import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './layouts/AppLayout';
import LoadingSpinner from './components/LoadingSpinner';

import WelcomePage from './pages/WelcomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProductsListPage from './pages/ProductsListPage';
import ProductFormPage from './pages/ProductFormPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SuppliersListPage from './pages/SuppliersListPage';
import SupplierFormPage from './pages/SupplierFormPage';
import SupplierDetailPage from './pages/SupplierDetailPage';
import SettingsPage from './pages/SettingsPage';

import { checkAdminExists } from './services/authService';

/**
 * Decides where "/" should send the visitor:
 * - No administrator account in the database yet -> Welcome (create admin)
 * - Administrator exists but not logged in -> Login
 * - Administrator exists and is logged in -> Dashboard
 */
function EntryGate() {
  const { isAuthenticated } = useAuth();
  const [adminExists, setAdminExists] = useState(null);

  useEffect(() => {
    let active = true;
    checkAdminExists()
      .then((exists) => active && setAdminExists(exists))
      .catch(() => active && setAdminExists(true)); // fail safe: show login, not welcome
    return () => {
      active = false;
    };
  }, []);

  if (adminExists === null) {
    return <LoadingSpinner fullPage label="Loading" />;
  }

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  if (!adminExists) return <Navigate to="/welcome" replace />;
  return <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<EntryGate />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />

        <Route path="/products" element={<ProductsListPage />} />
        <Route path="/products/new" element={<ProductFormPage mode="create" />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/products/:id/edit" element={<ProductFormPage mode="edit" />} />

        <Route path="/suppliers" element={<SuppliersListPage />} />
        <Route path="/suppliers/new" element={<SupplierFormPage mode="create" />} />
        <Route path="/suppliers/:id" element={<SupplierDetailPage />} />
        <Route path="/suppliers/:id/edit" element={<SupplierFormPage mode="edit" />} />

        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </AuthProvider>
  );
}
