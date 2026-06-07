import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import CategoryBadge from '../components/CategoryBadge';
import '../styles/pages.css';

const AnnouncementDetail = () => {
  const { id } = useParams();
  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/announcements/${id}`)
      .then(({ data }) => setAnnouncement(data))
      .catch(() => setError('Announcement not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (error) return <div className="container empty-state"><h3>{error}</h3><Link to="/announcements">← Back</Link></div>;

  return (
    <div className="container detail-page">
      <Link to="/announcements" style={{ fontSize: '0.9rem' }}>← Back to Announcements</Link>
      <div className="detail-header">
        <CategoryBadge category={announcement.category} />
        <h1>{announcement.title}</h1>
        <div className="detail-meta">
          <span>Posted by: {announcement.postedByAdmin?.name || 'Administrator'}</span>
          <span>
            {new Date(announcement.datePosted).toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>
      </div>
      <div className="detail-content">
        {announcement.content.split('\n').map((para, i) => (
          <p key={i} style={{ marginBottom: para ? '1rem' : 0 }}>{para}</p>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementDetail;
