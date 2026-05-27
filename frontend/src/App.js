import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';

import Home from './pages/Home';
import Announcements from './pages/Announcements';
import AnnouncementDetail from './pages/AnnouncementDetail';
import MemberLogin from './pages/MemberLogin';
import MemberRegister from './pages/MemberRegister';
import ReportIssue from './pages/ReportIssue';
import MyReports from './pages/MyReports';
import Notifications from './pages/Notifications';
import AdminLogin from './pages/AdminLogin';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminReports from './pages/admin/AdminReports';
import AdminMembers from './pages/admin/AdminMembers';
import AdminCategories from './pages/admin/AdminCategories';
import AdminActivityLogs from './pages/admin/AdminActivityLogs';

import './styles/layout.css';

function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/announcements/:id" element={<AnnouncementDetail />} />
          <Route path="/login" element={<MemberLogin />} />
          <Route path="/register" element={<MemberRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/report"
            element={
              <ProtectedRoute role="member">
                <ReportIssue />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-reports"
            element={
              <ProtectedRoute role="member">
                <MyReports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute role="member">
                <Notifications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="members" element={<AdminMembers />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="activity" element={<AdminActivityLogs />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
