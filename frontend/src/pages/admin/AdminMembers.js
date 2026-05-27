import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMembers = () => {
    api.get('/members')
      .then(({ data }) => setMembers(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove member "${name}" from the system?`)) return;
    await api.delete(`/members/${id}`);
    fetchMembers();
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <>
      <div className="admin-page-header">
        <h1>Community Members</h1>
        <span style={{ color: 'var(--color-text-muted)' }}>{members.length} registered members</span>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Village</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m._id}>
                  <td><strong>{m.name}</strong></td>
                  <td>{m.email}</td>
                  <td>{m.phone}</td>
                  <td>{m.village}</td>
                  <td>{new Date(m.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(m._id, m.name)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminMembers;
