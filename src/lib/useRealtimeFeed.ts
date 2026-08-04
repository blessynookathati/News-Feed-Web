import { useState, useEffect, useCallback } from 'react';
import { initialArticles, generateRandomArticle } from './mockData';
import type { Article } from './mockData';

export interface ToastMessage {
  id: string;
  title: string;
  articleId: string;
}

export function useRealtimeFeed(
  isBrokenMode: boolean = false
) {
  const [articles, setArticles] = useState<Article[]>(() => {
    // Return base articles
    return initialArticles;
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('news_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [articleLikes, setArticleLikes] = useState<Record<string, { heart: number; thumbsUp: number; insightful: number }>>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Toggle Bookmark
  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id];
      localStorage.setItem('news_bookmarks', JSON.stringify(next));
      return next;
    });
  }, []);

  // Handle Like Increment
  const addLike = useCallback((id: string, type: 'heart' | 'thumbsUp' | 'insightful') => {
    setArticleLikes((prev) => {
      const current = prev[id] || { heart: 0, thumbsUp: 0, insightful: 0 };
      return {
        ...prev,
        [id]: {
          ...current,
          [type]: current[type] + 1,
        },
      };
    });
  }, []);

  // Remove Toast
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Simulate incoming WebSocket message every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newArticle = generateRandomArticle();
      
      // Add article to feed
      setArticles((prev) => [newArticle, ...prev]);

      // Add Toast Notification
      setToasts((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          title: `Breaking News: ${newArticle.title}`,
          articleId: newArticle.id,
        },
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Simulate loading older articles for Infinite Scroll
  const loadMoreArticles = useCallback(() => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    setTimeout(() => {
      const nextBatch = Array.from({ length: 4 }, () => generateRandomArticle());
      setArticles((prev) => [...prev, ...nextBatch]);
      setIsLoadingMore(false);
    }, isBrokenMode ? 2000 : 800); // Broken mode loader has artificial latency
  }, [isLoadingMore, isBrokenMode]);

  // Compute final likes (merging original likes with dynamic increments)
  const getArticleLikes = useCallback(
    (article: Article) => {
      const dynamic = articleLikes[article.id] || { heart: 0, thumbsUp: 0, insightful: 0 };
      return {
        heart: article.likes.heart + dynamic.heart,
        thumbsUp: article.likes.thumbsUp + dynamic.thumbsUp,
        insightful: article.likes.insightful + dynamic.insightful,
      };
    },
    [articleLikes]
  );

  return {
    articles,
    bookmarks,
    toasts,
    isLoadingMore,
    toggleBookmark,
    addLike,
    removeToast,
    loadMoreArticles,
    getArticleLikes,
  };
}
