import React from 'react';
import type { Article } from '../lib/mockData';


interface ArticleCardProps {
  article: Article;
  onSelectArticle: (id: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  likes: { heart: number; thumbsUp: number; insightful: number };
  onAddLike: (id: string, type: 'heart' | 'thumbsUp' | 'insightful') => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  onSelectArticle,
  isBookmarked,
  onToggleBookmark,
  likes,
  onAddLike,
}) => {
  return (
    <article className="article-card glass-panel" onClick={() => onSelectArticle(article.id)}>
      <div className="card-image-wrapper">
        {/* Anti-Pattern: Missing width/height attributes on card thumbnail */}
        <img 
          src={article.thumbnailUrl} 
          alt={article.title} 
          className="card-thumbnail" 
        />
        <span className="card-category-badge">{article.category}</span>
      </div>

      <div className="card-content">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-excerpt">{article.excerpt}</p>
        
        <div className="card-author-line">
          {/* Anti-Pattern: Missing width/height attributes on author avatar */}
          <img 
            src={article.author.avatarUrl} 
            alt={article.author.name} 
            className="card-author-avatar" 
          />
          <div className="card-author-details">
            <span className="card-author-name">{article.author.name}</span>
            <span className="card-date">
              {new Date(article.date).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <div className="reactions-row">
            <button 
              className="reaction-btn" 
              onClick={() => onAddLike(article.id, 'heart')}
              title="Love this story"
            >
              ❤️ <span className="reaction-count">{likes.heart}</span>
            </button>
            <button 
              className="reaction-btn" 
              onClick={() => onAddLike(article.id, 'thumbsUp')}
              title="Like this story"
            >
              👍 <span className="reaction-count">{likes.thumbsUp}</span>
            </button>
            <button 
              className="reaction-btn" 
              onClick={() => onAddLike(article.id, 'insightful')}
              title="Insightful reading"
            >
              💡 <span className="reaction-count">{likes.insightful}</span>
            </button>
          </div>
          
          <button 
            className={`bookmark-btn-mini ${isBookmarked ? 'active' : ''}`}
            onClick={() => onToggleBookmark(article.id)}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Article'}
            aria-label="Bookmark article"
          >
            {isBookmarked ? '🔖' : '🗂️'}
          </button>
        </div>
      </div>
    </article>
  );
};
