import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="skeleton-card glass-panel">
      <div className="skeleton-thumbnail shimmer"></div>
      <div className="skeleton-content">
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-excerpt shimmer"></div>
        <div className="skeleton-excerpt shimmer short"></div>
        
        <div className="skeleton-author-row">
          <div className="skeleton-avatar shimmer"></div>
          <div className="skeleton-author-text">
            <div className="skeleton-name shimmer"></div>
            <div className="skeleton-date shimmer"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="article-grid">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};
