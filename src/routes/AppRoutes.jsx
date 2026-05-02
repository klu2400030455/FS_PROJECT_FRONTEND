import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Auth pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Public / Customer pages
import Home from '../pages/Home';
import Products from '../pages/customer/Products';
import About from '../pages/customer/About';
import Contact from '../pages/customer/Contact';
import ProductDetails from '../pages/customer/ProductDetails';
import Cart from '../pages/customer/Cart';
import Orders from '../pages/customer/Orders';
import Wishlist from '../pages/customer/Wishlist';
import Reviews from '../pages/customer/Reviews';
import ViewReviews from '../pages/common/ViewReviews';
import CustomerDashboard from '../pages/customer/CustomerDashboard';

// Artisan pages
import ArtisanDashboard from '../pages/artisan/ArtisanDashboard';
import ArtisanAddProduct from '../pages/artisan/ArtisanAddProduct';
import ArtisanEditProduct from '../pages/artisan/ArtisanEditProduct';
import ArtisanMyProducts from '../pages/artisan/ArtisanMyProducts';
import ArtisanOrders from '../pages/artisan/ArtisanOrders';
import ArtisanMessages from '../pages/artisan/ArtisanMessages';

// Admin pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminManageUsers from '../pages/admin/AdminManageUsers';
import AdminContactMessages from '../pages/admin/AdminContactMessages';
import AdminTransactions from '../pages/admin/AdminTransactions';
import AdminReports from '../pages/admin/AdminReports';

// Consultant pages
import ConsultantDashboard from '../pages/consultant/ConsultantDashboard';
import ConsultantVerifyContent from '../pages/consultant/ConsultantVerifyContent';

// Layouts
import MainLayout from '../layouts/MainLayout';

// Other
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>

      {/* ── Public routes (no login required) ─────────────────────────────── */}
      {/* Auth pages still get the shared Navbar + Footer */}
      <Route path="/login"    element={<MainLayout><Login /></MainLayout>} />
      <Route path="/register" element={<MainLayout><Register /></MainLayout>} />

      {/* Browsing pages */}
      <Route path="/"           element={<MainLayout><Home /></MainLayout>} />
      <Route path="/products"   element={<MainLayout><Products /></MainLayout>} />
      <Route path="/about"      element={<MainLayout><About /></MainLayout>} />
      <Route path="/contact"    element={<MainLayout><Contact /></MainLayout>} />
      <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />

      {/* Customer-only pages (logged in as customer) */}
      <Route path="/customer/dashboard" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <MainLayout><CustomerDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/customer/cart" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <MainLayout><Cart /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/customer/orders" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <MainLayout><Orders /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/customer/wishlist" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <MainLayout><Wishlist /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/customer/reviews" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <MainLayout><Reviews /></MainLayout>
        </ProtectedRoute>
      } />

      {/* ── Artisan routes ─────────────────────────────────────────────────── */}
      <Route path="/artisan/dashboard" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/add-product" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanAddProduct /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/edit-product/:id" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanEditProduct /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/products" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanMyProducts /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/orders" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanOrders /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/reviews" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ViewReviews /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/messages" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <MainLayout><ArtisanMessages /></MainLayout>
        </ProtectedRoute>
      } />

      {/* ── Admin routes ───────────────────────────────────────────────────── */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><AdminDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/reviews" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><ViewReviews /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><AdminManageUsers /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/contacts" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><AdminContactMessages /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/transactions" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><AdminTransactions /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/reports" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout><AdminReports /></MainLayout>
        </ProtectedRoute>
      } />

      {/* ── Consultant routes ──────────────────────────────────────────────── */}
      <Route path="/consultant/dashboard" element={
        <ProtectedRoute allowedRoles={['consultant', 'cultural_consultant']}>
          <MainLayout><ConsultantDashboard /></MainLayout>
        </ProtectedRoute>
      } />
      <Route path="/consultant/verify" element={
        <ProtectedRoute allowedRoles={['consultant', 'cultural_consultant']}>
          <MainLayout><ConsultantVerifyContent /></MainLayout>
        </ProtectedRoute>
      } />

      {/* ── 404 ────────────────────────────────────────────────────────────── */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;
