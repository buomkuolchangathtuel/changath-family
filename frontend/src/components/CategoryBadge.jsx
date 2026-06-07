import React from 'react';

const CategoryBadge = ({ category }) => {
  const key = category?.toLowerCase() || 'default';
  const classMap = {
    health: 'badge-health',
    agriculture: 'badge-agriculture',
    governance: 'badge-governance',
    market: 'badge-market',
  };

  return (
    <span className={`badge ${classMap[key] || 'badge-governance'}`}>
      {category}
    </span>
  );
};

export default CategoryBadge;
