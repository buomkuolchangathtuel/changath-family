import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import '../styles/pages.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = () => {
    api.get('/notifications')
      .then(({ data }) => setNotifications(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    fetchNotifications();
  };

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    fetchNotifications();
  };

  const unread = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="container" style={{ padding: '2rem 0 4rem' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>Notification Center</h1>
          <p>Stay updated on announcements and report status changes</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="btn btn-secondary btn-sm">
            Mark all as read ({unread})
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading-spinner">Loading notifications...</div>
      ) : notifications.length === 0 ? (
        <div className="empty-state card">
          <h3>No notifications yet</h3>
          <p>You will receive alerts when new announcements are posted or your reports are updated.</p>
        </div>
      ) : (
        <div className="notification-list">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`notification-item ${!n.isRead ? 'unread' : ''}`}
              onClick={() => !n.isRead && markAsRead(n._id)}
              style={{ cursor: !n.isRead ? 'pointer' : 'default' }}
            >
              <p>{n.message}</p>
              <time>{new Date(n.dateSent).toLocaleString()}</time>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
