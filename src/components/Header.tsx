import React, { useState } from 'react';
import type { Article } from '../lib/mockData';


interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  bookmarksCount: number;
  bookmarkedArticles: Article[];
  onSelectArticle: (id: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  bookmarksCount,
  bookmarkedArticles,
  onSelectArticle,
  theme,
  toggleTheme,
}) => {
  const [showBookmarksPanel, setShowBookmarksPanel] = useState(false);

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="theme-toggle-container">
          <button 
            className="icon-btn theme-toggle" 
            onClick={toggleTheme} 
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
        
        <div className="brand-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <h1>THE NOOK TIMES</h1>
          <p className="brand-tagline">Blessy Nookathati &bull; Premium Real-Time Chronicles</p>
        </div>

        <div className="header-actions">
          <button 
            className={`bookmark-trigger-btn ${showBookmarksPanel ? 'active' : ''}`}
            onClick={() => setShowBookmarksPanel(!showBookmarksPanel)}
            aria-label="View bookmarked articles"
          >
            🔖 Bookmarks <span className="badge">{bookmarksCount}</span>
          </button>
        </div>
      </div>

      <div className="header-bottom">
        <div className="search-bar-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search breaking stories, tech trends, research..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {showBookmarksPanel && (
        <div className="bookmarks-dropdown-panel glass-panel">
          <div className="panel-header">
            <h3>Saved Articles</h3>
            <button className="close-btn" onClick={() => setShowBookmarksPanel(false)}>&times;</button>
          </div>
          <div className="panel-content">
            {bookmarkedArticles.length === 0 ? (
              <p className="empty-msg">No bookmarked articles yet.</p>
            ) : (
              <ul className="bookmark-list">
                {bookmarkedArticles.map((article) => (
                  <li 
                    key={article.id} 
                    onClick={() => {
                      onSelectArticle(article.id);
                      setShowBookmarksPanel(false);
                    }}
                  >
                    <span className="bookmark-cat">{article.category}</span>
                    <h4 className="bookmark-title">{article.title}</h4>
                    <span className="bookmark-time">{article.readTime}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
