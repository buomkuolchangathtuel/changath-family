import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import '../styles/layout.css';

const AdminLayout = () => (
  <div className="admin-layout">
    <aside className="admin-sidebar">
      <h2>Admin Panel</h2>
      <ul className="admin-nav">
        <li><NavLink to="/admin" end>📊 Dashboard</NavLink></li>
        <li><NavLink to="/admin/announcements">📢 Announcements</NavLink></li>
        <li><NavLink to="/admin/reports">📋 Community Reports</NavLink></li>
        <li><NavLink to="/admin/members">👥 Members</NavLink></li>
        <li><NavLink to="/admin/categories">🏷️ Categories</NavLink></li>
        <li><NavLink to="/admin/activity">📝 Activity Logs</NavLink></li>
      </ul>
    </aside>
    <main className="admin-content">
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
