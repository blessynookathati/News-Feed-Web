import React from 'react';
import type { Article } from '../lib/mockData';


interface HeroProps {
  article: Article;
  onSelectArticle: (id: string) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  article,
  onSelectArticle,
  bookmarks,
  onToggleBookmark,
}) => {
  const isBookmarked = bookmarks.includes(article.id);

  return (
    <section className="hero-section" onClick={() => onSelectArticle(article.id)}>
      <div className="hero-image-wrapper">
        {/* Fix: Optimized WebP format, explicit dimensions, high fetch priority, and async decoding */}
        <img
          src="/hero.webp"
          alt="An inspiring hero image for our news feed"
          width={1200}
          height={630}
          fetchPriority="high"
          decoding="async"
          className="hero-image"
          style={{ width: '100%', height: 'auto' }}
        />
        <span className="hero-badge">FEATURED STORY</span>
      </div>

      <div className="hero-details">
        <div className="hero-meta">
          <span className="category-label">{article.category}</span>
          <span className="read-time">{article.readTime}</span>
        </div>
        <h2 className="hero-title">{article.title}</h2>
        <p className="hero-excerpt">{article.excerpt}</p>
        
        <div className="hero-footer" onClick={(e) => e.stopPropagation()}>
          <div className="author-info">
            <img 
              src={article.author.avatarUrl} 
              alt={article.author.name} 
              width={40}
              height={40}
              className="author-avatar"
            />
            <div>
              <p className="author-name">{article.author.name}</p>
              <p className="author-role">{article.author.role}</p>
            </div>
          </div>
          <button 
            className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
            onClick={() => onToggleBookmark(article.id)}
            aria-label={isBookmarked ? 'Saved' : 'Save Story'}
          >
            {isBookmarked ? '🔖 Saved' : '🔖 Save Story'}
          </button>
        </div>
      </div>
    </section>
  );
};
