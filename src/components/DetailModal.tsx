import React, { useEffect } from 'react';
import type { Article } from '../lib/mockData';


interface DetailModalProps {
  article: Article | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  likes: { heart: number; thumbsUp: number; insightful: number };
  onAddLike: (id: string, type: 'heart' | 'thumbsUp' | 'insightful') => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  article,
  onClose,
  isBookmarked,
  onToggleBookmark,
  likes,
  onAddLike,
}) => {
  useEffect(() => {
    if (article) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [article]);

  if (!article) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          &times;
        </button>

        <div className="modal-header-meta">
          <span className="modal-category">{article.category}</span>
          <span className="modal-date">
            Published {new Date(article.date).toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
          <span className="modal-readtime">{article.readTime}</span>
        </div>

        <h2 className="modal-title">{article.title}</h2>

        <div className="modal-author-profile">
          <img 
            src={article.author.avatarUrl} 
            alt={article.author.name} 
            width={48}
            height={48}
            className="modal-author-avatar" 
          />
          <div className="modal-author-info">
            <h4 className="modal-author-name">{article.author.name}</h4>
            <p className="modal-author-role">{article.author.role}</p>
          </div>
          <button 
            className={`bookmark-btn-modal ${isBookmarked ? 'active' : ''}`}
            onClick={() => onToggleBookmark(article.id)}
            aria-label={isBookmarked ? 'Saved' : 'Save'}
          >
            {isBookmarked ? '🔖 Saved' : '🔖 Save'}
          </button>
        </div>

        <div className="modal-body-content">
          <img 
            src={article.thumbnailUrl} 
            alt={article.title} 
            width={600}
            height={400}
            className="modal-hero-image"
          />
          
          <div className="modal-paragraphs">
            <p className="lead-paragraph">{article.excerpt}</p>
            <p>{article.content}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        <div className="modal-footer-interactions">
          <h3>Was this article valuable? React below:</h3>
          <div className="modal-reactions-row">
            <button 
              className="modal-reaction-btn heart" 
              onClick={() => onAddLike(article.id, 'heart')}
            >
              ❤️ Like <span className="count">{likes.heart}</span>
            </button>
            <button 
              className="modal-reaction-btn thumbs" 
              onClick={() => onAddLike(article.id, 'thumbsUp')}
            >
              👍 Helpful <span className="count">{likes.thumbsUp}</span>
            </button>
            <button 
              className="modal-reaction-btn light" 
              onClick={() => onAddLike(article.id, 'insightful')}
            >
              💡 Insightful <span className="count">{likes.insightful}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
