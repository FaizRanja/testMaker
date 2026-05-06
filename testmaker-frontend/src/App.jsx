import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import GeneratePaperPage from './pages/GeneratePaperPage';
import PaperPreviewPage from './pages/PaperPreviewPage';
import MyPapersPage from './pages/MyPapersPage';
import QuestionsPage from './pages/QuestionsPage';
import UploadPage from './pages/admin/UploadPage'; 
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLoginPage from './pages/admin/AdminLoginPage';

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-900">

        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* Protected Routes (Institute & Admin) */}
          <Route element={<ProtectedRoute allowedRoles={['INSTITUTE', 'ADMIN']} />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/generate-paper" element={<GeneratePaperPage />} />
            <Route path="/paper/preview/:id" element={<PaperPreviewPage />} />
            <Route path="/my-papers" element={<MyPapersPage />} />
            <Route path="/questions" element={<QuestionsPage />} />
            <Route path="/upload" element={<UploadPage />} />
          </Route>

          {/* Fallback */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
