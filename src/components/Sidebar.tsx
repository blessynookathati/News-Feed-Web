import React, { useState } from 'react';
import type { Article } from '../lib/mockData';


interface SidebarProps {
  articles: Article[];
  onSelectArticle: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ articles, onSelectArticle }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Get top 4 trending stories based on likes counts
  const trendingStories = [...articles]
    .sort((a, b) => {
      const likesA = a.likes.heart + a.likes.thumbsUp + a.likes.insightful;
      const likesB = b.likes.heart + b.likes.thumbsUp + b.likes.insightful;
      return likesB - likesA;
    })
    .slice(0, 4);

  // Group stats
  const categoryStats = articles.reduce((acc, current) => {
    acc[current.category] = (acc[current.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <aside className="site-sidebar">
      {/* Trending headlines */}
      <div className="sidebar-section glass-panel">
        <h3 className="section-title">Trending Stories ⚡</h3>
        <ul className="trending-list">
          {trendingStories.map((story, index) => (
            <li key={story.id} onClick={() => onSelectArticle(story.id)}>
              <span className="trending-rank">0{index + 1}</span>
              <div className="trending-info">
                <span className="trending-category">{story.category}</span>
                <h4 className="trending-story-title">{story.title}</h4>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Feed statistics */}
      <div className="sidebar-section glass-panel">
        <h3 className="section-title">Feed Insights 📊</h3>
        <div className="stats-grid">
          {Object.entries(categoryStats).map(([cat, count]) => (
            <div key={cat} className="stat-card">
              <span className="stat-label">{cat}</span>
              <span className="stat-value">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Signup widget */}
      <div className="sidebar-section newsletter-box glass-panel">
        <h3 className="section-title">The Dispatch 📬</h3>
        <p className="newsletter-text">
          Receive critical real-time alerts and weekly industry updates directly in your inbox.
        </p>

        {isSubscribed ? (
          <div className="subscribe-success">
            <span className="success-icon">🎉</span>
            <h4>You are on the list!</h4>
            <p>Welcome to a premium reading circle.</p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <div className="form-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                aria-label="Email Address"
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </div>
            {errorMsg && <p className="error-text">{errorMsg}</p>}
          </form>
        )}
      </div>
    </aside>
  );
};
