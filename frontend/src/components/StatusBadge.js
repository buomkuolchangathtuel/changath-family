import React from 'react';

const StatusBadge = ({ status }) => {
  const classMap = {
    Pending: 'badge-pending',
    Reviewed: 'badge-reviewed',
    Resolved: 'badge-resolved',
  };

  return <span className={`badge ${classMap[status] || 'badge-pending'}`}>{status}</span>;
};

export default StatusBadge;
