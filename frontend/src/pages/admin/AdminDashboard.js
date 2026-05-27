import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import '../../styles/pages.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner">Loading dashboard...</div>;

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Bar Buoy Village Community Information System</p>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {[
          { label: 'Community Members', value: stats?.members || 0, link: '/admin/members' },
          { label: 'Announcements', value: stats?.announcements || 0, link: '/admin/announcements' },
          { label: 'Community Reports', value: stats?.reports || 0, link: '/admin/reports' },
          { label: 'Pending Reports', value: stats?.pendingReports || 0, link: '/admin/reports', accent: true },
        ].map((s) => (
          <Link key={s.label} to={s.link} style={{ textDecoration: 'none' }}>
            <div className={`stat-card ${s.accent ? 'accent' : ''}`}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem' }}>Reports by Status</h3>
            {stats?.reportStats?.length > 0 ? (
              <ul style={{ listStyle: 'none' }}>
                {stats.reportStats.map((r) => (
                  <li key={r._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
                    <span>{r._id}</span>
                    <strong>{r.count}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'var(--color-text-muted)' }}>No reports yet</p>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem' }}>Announcements by Category</h3>
            {stats?.categoryStats?.length > 0 ? (
              <ul style={{ listStyle: 'none' }}>
                {stats.categoryStats.map((c) => (
                  <li key={c._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)' }}>
                    <span>{c._id}</span>
                    <strong>{c.count}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'var(--color-text-muted)' }}>No announcements yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <div className="card-body">
          <h3 style={{ marginBottom: '1rem' }}>Recent Activity</h3>
          {stats?.recentLogs?.length > 0 ? (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Admin</th>
                    <th>Action</th>
                    <th>Details</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentLogs.map((log) => (
                    <tr key={log._id}>
                      <td>{log.admin?.name}</td>
                      <td>{log.action}</td>
                      <td>{log.details || '—'}</td>
                      <td>{new Date(log.timestamp).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: 'var(--color-text-muted)' }}>No activity logged yet</p>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
