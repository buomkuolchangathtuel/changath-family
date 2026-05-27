import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import '../styles/pages.css';

const ReportIssue = () => {
  const [form, setForm] = useState({ issueTitle: '', description: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.post('/reports', form);
      setSuccess('Your report has been submitted successfully. Community leaders will review it soon.');
      setForm({ issueTitle: '', description: '' });
      setTimeout(() => navigate('/my-reports'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0 4rem' }}>
      <div className="page-header">
        <h1>Report a Community Issue</h1>
        <p>Submit issues that require attention from village administrators</p>
      </div>

      <div className="card report-form-card">
        <div className="card-body">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Issue Title</label>
              <input
                type="text"
                className="form-control"
                value={form.issueTitle}
                onChange={(e) => setForm({ ...form, issueTitle: e.target.value })}
                placeholder="e.g., Broken water pump near the school"
                required
              />
            </div>
            <div className="form-group">
              <label>Detailed Description</label>
              <textarea
                className="form-control"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the issue, its location, and any urgency..."
                required
                rows={6}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
