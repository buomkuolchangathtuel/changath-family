import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Modal from '../../components/Modal';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });
  const [error, setError] = useState('');

  const fetchCategories = () => {
    api.get('/categories')
      .then(({ data }) => setCategories(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreate = () => {
    setForm({ name: '', description: '' });
    setError('');
    setModal('create');
  };

  const openEdit = (c) => {
    setForm({ name: c.name, description: c.description || '' });
    setError('');
    setModal({ type: 'edit', id: c._id });
  };

  const handleSave = async () => {
    setError('');
    try {
      if (modal === 'create') {
        await api.post('/categories', form);
      } else {
        await api.put(`/categories/${modal.id}`, form);
      }
      setModal(null);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save category');
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || `Cannot delete "${name}"`);
    }
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    <>
      <div className="admin-page-header">
        <h1>Information Categories</h1>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Category</button>
      </div>

      <div className="grid-2">
        {categories.map((c) => (
          <div key={c._id} className="card">
            <div className="card-body">
              <h3 style={{ marginBottom: '0.5rem' }}>{c.name}</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>{c.description || 'No description'}</p>
              <div className="action-buttons">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(c)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id, c.name)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal
          title={modal === 'create' ? 'Add New Category' : 'Edit Category'}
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
            <label>Category Name</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </Modal>
      )}
    </>
  );
};

export default AdminCategories;
