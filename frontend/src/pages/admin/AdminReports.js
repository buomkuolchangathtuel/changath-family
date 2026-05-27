import React, { useCallback, useEffect, useState } from 'react';
import api from '../../api/axios';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ status: 'Pending', adminNotes: '' });

  const fetchReports = useCallback(() => {
    setLoading(true);
    const params = filter !== 'all' ? `?status=${filter}` : '';
    api.get(`/reports${params}`)
      .then(({ data }) => setReports(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const openUpdate = (report) => {
    setSelected(report);
    setForm({ status: report.status, adminNotes: report.adminNotes || '' });
  };

  const handleUpdate = async () => {
    await api.put(`/reports/${selected._id}`, form);
    setSelected(null);
    fetchReports();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this report?')) return;
    await api.delete(`/reports/${id}`);
    fetchReports();
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <>
      <div className="admin-page-header">
        <h1>Community Reports</h1>
        <select className="form-control" style={{ maxWidth: 200 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Issue</th>
                <th>Member</th>
                <th>Village</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No reports found</td></tr>
              ) : (
                reports.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>{r.issueTitle}</strong>
                      <br /><small style={{ color: 'var(--color-text-muted)' }}>{r.description?.slice(0, 60)}...</small>
                    </td>
                    <td>{r.member?.name}<br /><small>{r.member?.email}</small></td>
                    <td>{r.member?.village}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>{new Date(r.dateSubmitted).toLocaleDateString()}</td>
                    <td className="action-buttons">
                      <button className="btn btn-primary btn-sm" onClick={() => openUpdate(r)}>Update</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r._id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <Modal
          title={`Update Report: ${selected.issueTitle}`}
          onClose={() => setSelected(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setSelected(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdate}>Save & Notify Member</button>
            </>
          }
        >
          <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>{selected.description}</p>
          <div className="form-group">
            <label>Status</label>
            <select className="form-control" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
          <div className="form-group">
            <label>Admin Notes (visible to member)</label>
            <textarea className="form-control" rows={3} value={form.adminNotes} onChange={(e) => setForm({ ...form, adminNotes: e.target.value })} />
          </div>
        </Modal>
      )}
    </>
  );
};

export default AdminReports;
