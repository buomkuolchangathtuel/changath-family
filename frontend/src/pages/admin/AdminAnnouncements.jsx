import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import CategoryBadge from '../../components/CategoryBadge';
import Modal from '../../components/Modal';

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', category: 'Health', isPublished: true });
  const [error, setError] = useState('');

  const fetchData = async () => {
    const [annRes, catRes] = await Promise.all([
      api.get('/announcements/admin/all'),
      api.get('/categories'),
    ]);
    setAnnouncements(annRes.data);
    setCategories(catRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openCreate = () => {
    setForm({ title: '', content: '', category: categories[0]?.name || 'Health', isPublished: true });
    setError('');
    setModal('create');
  };

  const openEdit = (a) => {
    setForm({ title: a.title, content: a.content, category: a.category, isPublished: a.isPublished });
    setError('');
    setModal({ type: 'edit', id: a._id });
  };

  const handleSave = async () => {
    setError('');
    try {
      if (modal === 'create') {
        await api.post('/announcements', form);
      } else {
        await api.put(`/announcements/${modal.id}`, form);
      }
      setModal(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    await api.delete(`/announcements/${id}`);
    fetchData();
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <>
      <div className="admin-page-header">
        <h1>Manage Announcements</h1>
        <button className="btn btn-primary" onClick={openCreate}>+ Post Announcement</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {announcements.map((a) => (
                <tr key={a._id}>
                  <td><strong>{a.title}</strong></td>
                  <td><CategoryBadge category={a.category} /></td>
                  <td>{a.isPublished ? '✅ Published' : '⏸ Draft'}</td>
                  <td>{new Date(a.datePosted).toLocaleDateString()}</td>
                  <td className="action-buttons">
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(a)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal
          title={modal === 'create' ? 'Post New Announcement' : 'Edit Announcement'}
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save</button>
            </>
          }
        >
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group">
            <label>Title</label>
            <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Content</label>
            <textarea className="form-control" rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
              {' '}Publish immediately (notify all members)
            </label>
          </div>
        </Modal>
      )}
    </>
  );
};

export default AdminAnnouncements;
