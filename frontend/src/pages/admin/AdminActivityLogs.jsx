import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/activity-logs')
      .then(({ data }) => setLogs(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <>
      <div className="admin-page-header">
        <h1>Activity Logs</h1>
        <span style={{ color: 'var(--color-text-muted)' }}>Administrative actions audit trail</span>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Admin</th>
                <th>Action</th>
                <th>Details</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>No activity logged yet</td></tr>
              ) : (
                logs.map((log) => (
                  <tr key={log._id}>
                    <td>{log.admin?.name} <small>({log.admin?.role})</small></td>
                    <td>{log.action}</td>
                    <td>{log.details || '—'}</td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminActivityLogs;
