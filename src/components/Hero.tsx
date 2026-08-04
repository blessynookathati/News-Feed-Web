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
        {/* Anti-Pattern: Lazy loading above-the-fold content & omitting width/height */}
        <img
          src="/hero.png"
          alt="An inspiring hero image for our news feed"
          loading="lazy"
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
            aria-label="Bookmark featured story"
          >
            {isBookmarked ? '🔖 Saved' : '🔖 Save Story'}
          </button>
        </div>
      </div>
    </section>
  );
};
