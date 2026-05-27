import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import CategoryBadge from '../components/CategoryBadge';
import '../styles/pages.css';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    params.append('sort', sort);

    api.get(`/announcements?${params}`)
      .then(({ data }) => setAnnouncements(data))
      .catch(() => setAnnouncements([]))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <div className="container" style={{ padding: '2rem 0 4rem' }}>
      <div className="page-header">
        <h1>Community Announcement Board</h1>
        <p>Browse health alerts, agricultural advisories, governance updates, and market information</p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          className="form-control"
          placeholder="Search announcements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="form-control" value={sort} onChange={(e) => setSort(e.target.value)} style={{ maxWidth: 180 }}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <div className="category-pills" style={{ marginBottom: '2rem' }}>
        <button
          className={`category-pill ${category === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c._id}
            className={`category-pill ${category === c.name ? 'active' : ''}`}
            onClick={() => setCategory(c.name)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-spinner">Loading announcements...</div>
      ) : announcements.length === 0 ? (
        <div className="empty-state card">
          <h3>No announcements found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="announcement-grid">
          {announcements.map((a) => (
            <Link key={a._id} to={`/announcements/${a._id}`} className="announcement-card">
              <div className="announcement-card-header">
                <h3>{a.title}</h3>
                <CategoryBadge category={a.category} />
              </div>
              <div className="announcement-card-body">
                <p>{a.content}</p>
              </div>
              <div className="announcement-card-footer">
                <span>{a.postedByAdmin?.name || 'Administrator'}</span>
                <span>{formatDate(a.datePosted)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;
