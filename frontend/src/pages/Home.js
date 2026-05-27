import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import CategoryBadge from '../components/CategoryBadge';
import '../styles/pages.css';

const Home = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/announcements')
      .then(({ data }) => setAnnouncements(data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <h1>Welcome to Bar Buoy Community Information System</h1>
          <p>
            Stay informed with timely health alerts, agricultural advisories, governance updates,
            and market prices — all in one trusted digital platform for our village.
          </p>
          <div className="hero-actions">
            <Link to="/announcements" className="btn btn-accent btn-lg">
              Browse Announcements
            </Link>
            <Link to="/register" className="btn btn-secondary btn-lg">
              Join the Community
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="section-title">
            <h2>How We Serve Our Community</h2>
            <p>Digital tools designed for rural villages in South Sudan</p>
          </div>
          <div className="grid-4">
            {[
              { icon: '🏥', title: 'Health Alerts', desc: 'Timely disease prevention and clinic information' },
              { icon: '🌾', title: 'Agriculture', desc: 'Farming advisories, weather, and crop guidance' },
              { icon: '🏛️', title: 'Governance', desc: 'Government and community meeting announcements' },
              { icon: '🛒', title: 'Market Prices', desc: 'Weekly market updates and trade opportunities' },
            ].map((f) => (
              <div key={f.title} className="card feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="section-title">
          <h2>Latest Announcements</h2>
          <p>Recent updates from community leaders</p>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading announcements...</div>
        ) : announcements.length === 0 ? (
          <div className="empty-state">
            <h3>No announcements yet</h3>
            <p>Check back soon for community updates.</p>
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
                  <span>{a.postedByAdmin?.name || 'Admin'}</span>
                  <span>{formatDate(a.datePosted)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/announcements" className="btn btn-primary">
            View All Announcements →
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
