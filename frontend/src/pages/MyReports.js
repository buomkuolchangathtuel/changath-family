import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';
import '../styles/pages.css';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/my')
      .then(({ data }) => setReports(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container" style={{ padding: '2rem 0 4rem' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>My Community Reports</h1>
          <p>Track the status of issues you have reported</p>
        </div>
        <Link to="/report" className="btn btn-primary">+ New Report</Link>
      </div>

      <div className="card">
        {loading ? (
          <div className="loading-spinner">Loading your reports...</div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <h3>No reports submitted yet</h3>
            <p>Report community issues to help village leaders take action.</p>
            <Link to="/report" className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit a Report</Link>
          </div>
        ) : (
          <div className="report-list">
            {reports.map((r) => (
              <div key={r._id} className="report-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <h4>{r.issueTitle}</h4>
                  <StatusBadge status={r.status} />
                </div>
                <p>{r.description}</p>
                {r.adminNotes && (
                  <p style={{ color: 'var(--color-primary)', fontSize: '0.9rem' }}>
                    <strong>Admin note:</strong> {r.adminNotes}
                  </p>
                )}
                <div className="report-item-meta">
                  <span>Submitted: {new Date(r.dateSubmitted).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReports;
