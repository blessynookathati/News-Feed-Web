import React from 'react';
import _ from 'lodash'; // Anti-Pattern: Importing the entire 71KB gzipped library
import type { Article } from '../lib/mockData';

import { ArticleCard } from './ArticleCard';

interface ArticleGridProps {
  articles: Article[];
  searchQuery: string;
  selectedCategory: string;
  onSelectArticle: (id: string) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  getArticleLikes: (article: Article) => { heart: number; thumbsUp: number; insightful: number };
  onAddLike: (id: string, type: 'heart' | 'thumbsUp' | 'insightful') => void;
}

export const ArticleGrid: React.FC<ArticleGridProps> = ({
  articles,
  searchQuery,
  selectedCategory,
  onSelectArticle,
  bookmarks,
  onToggleBookmark,
  getArticleLikes,
  onAddLike,
}) => {
  // Filter by category and search
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Anti-Pattern: Using Lodash's orderBy for a simple sort operation
  const sortedArticles = _.orderBy(filteredArticles, ['date'], ['desc']);

  return (
    <div className="article-grid">
      {sortedArticles.length === 0 ? (
        <div className="no-results glass-panel">
          <h3>No stories found matching your filter.</h3>
          <p>Try refining your search keyword or clearing the filters.</p>
        </div>
      ) : (
        sortedArticles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onSelectArticle={onSelectArticle}
            isBookmarked={bookmarks.includes(article.id)}
            onToggleBookmark={onToggleBookmark}
            likes={getArticleLikes(article)}
            onAddLike={onAddLike}
          />
        ))
      )}
    </div>
  );
};
