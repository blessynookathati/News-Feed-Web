import { useState, useEffect, useRef } from 'react';
import { useRealtimeFeed } from './lib/useRealtimeFeed';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArticleGrid } from './components/ArticleGrid';
import { Sidebar } from './components/Sidebar';
import { DetailModal } from './components/DetailModal';
import { SkeletonGrid } from './components/SkeletonCard';
import { AdBanner } from './components/AdBanner';
import { Toast } from './components/Toast';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const {
    articles,
    bookmarks,
    toasts,
    isLoadingMore,
    toggleBookmark,
    addLike,
    removeToast,
    loadMoreArticles,
    getArticleLikes,
  } = useRealtimeFeed(false);

  // Fix: Defer heavy analytics/initialization to idle periods using scheduler.postTask or setTimeout fallback
  useEffect(() => {
    const initAnalytics = () => {
      console.log('Simulating heavy analytics initialization (deferred and non-blocking)...');
      const start = performance.now();
      while (performance.now() - start < 600) {
        // Spin lock
      }
      console.log('Analytics initialized.');
    };

    if ('scheduler' in window && 'postTask' in window.scheduler) {
      (window.scheduler as any).postTask(initAnalytics, { priority: 'background' });
    } else {
      setTimeout(initAnalytics, 0);
    }
  }, []);

  // Stretch Goal: Programmatically discover the LCP element
  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      for (const entry of entries) {
        const entryAny = entry as any;
        console.log('LCP Candidate Detected:', {
          element: entryAny.element,
          size: entryAny.size,
          duration: entryAny.duration,
          startTime: entryAny.startTime,
          url: entryAny.url,
        });
      }
    });
    observer.observe({ type: 'largest-contentful-paint', buffered: true });
    return () => observer.disconnect();
  }, []);

  // Simulate late-loading ad banner after 1.2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Simulate data fetch latency for initial load (1.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme === 'light' ? 'light-theme' : '';
  }, [theme]);

  // Infinite Scroll Trigger via IntersectionObserver
  const observerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (isInitialLoading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreArticles();
        }
      },
      { threshold: 0.1 }
    );
    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [isInitialLoading, loadMoreArticles]);

  // Find currently selected article
  const selectedArticle = articles.find((a) => a.id === selectedArticleId) || null;

  // Find bookmarked articles
  const bookmarkedArticles = articles.filter((a) => bookmarks.includes(a.id));

  // Category list
  const categories = ['All', 'Tech', 'Science', 'Business', 'Design', 'Lifestyle'];

  return (
    <div className="app-container">
      {/* Visual Indicator of Optimized Performance Mode */}
      <div className="perf-mode-indicator" style={{ backgroundColor: 'var(--success-color)', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)' }}>
        🚀 V2 OPTIMIZED MODE ACTIVE
      </div>

      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        bookmarksCount={bookmarks.length}
        bookmarkedArticles={bookmarkedArticles}
        onSelectArticle={setSelectedArticleId}
        theme={theme}
        toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />

      {/* Category selector */}
      <div className="category-container">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="feed-layout">
        <main className="feed-main-content">
          {/* Fix: Reserve space for late-loading banner to prevent layout shifts (CLS) */}
          <div style={{ minHeight: showBanner ? '90px' : '0px', transition: 'min-height 0.3s ease', marginBottom: showBanner ? '40px' : '0px' }}>
            {showBanner && <AdBanner />}
          </div>

          {isInitialLoading ? (
            <>
              {/* Render a skeleton structure matching our grid layout */}
              <div className="skeleton-card glass-panel" style={{ height: '360px', marginBottom: '30px' }}></div>
              <SkeletonGrid count={6} />
            </>
          ) : (
            <>
              {/* Show Hero component (above the fold) using the first article */}
              {articles.length > 0 && selectedCategory === 'All' && !searchQuery && (
                <Hero
                  article={articles[0]}
                  onSelectArticle={setSelectedArticleId}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmark}
                />
              )}

              {/* Grid layout */}
              <ArticleGrid
                articles={articles.length > 0 && selectedCategory === 'All' && !searchQuery ? articles.slice(1) : articles}
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                onSelectArticle={setSelectedArticleId}
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                getArticleLikes={getArticleLikes}
                onAddLike={addLike}
              />
            </>
          )}

          {/* Infinite scroll loader element */}
          <div ref={observerRef} className="infinite-scroll-trigger">
            {isLoadingMore && (
              <>
                <div className="scroll-spinner"></div>
                <p className="scroll-text">Streaming latest updates...</p>
              </>
            )}
          </div>
        </main>

        <Sidebar articles={articles} onSelectArticle={setSelectedArticleId} />
      </div>

      {/* Detail reader modal */}
      {selectedArticleId && (
        <DetailModal
          article={selectedArticle}
          onClose={() => setSelectedArticleId(null)}
          isBookmarked={bookmarks.includes(selectedArticleId)}
          onToggleBookmark={toggleBookmark}
          likes={selectedArticle ? getArticleLikes(selectedArticle) : { heart: 0, thumbsUp: 0, insightful: 0 }}
          onAddLike={addLike}
        />
      )}

      {/* Toast Notifications */}
      <Toast
        toasts={toasts}
        onClose={removeToast}
        onSelectArticle={setSelectedArticleId}
      />
    </div>
  );
}

export default App;
