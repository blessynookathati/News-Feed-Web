import React, { useEffect } from 'react';
import type { ToastMessage } from '../lib/useRealtimeFeed';


interface ToastProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
  onSelectArticle: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onClose, onSelectArticle }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={onClose}
          onSelectArticle={onSelectArticle}
        />
      ))}
    </div>
  );
};

interface ToastItemProps {
  toast: ToastMessage;
  onClose: (id: string) => void;
  onSelectArticle: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose, onSelectArticle }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 5000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <div className="toast-card" onClick={() => onSelectArticle(toast.articleId)}>
      <div className="toast-content">
        <span className="toast-badge">LIVE UPDATE</span>
        <p className="toast-title">{toast.title}</p>
      </div>
      <button
        className="toast-close"
        onClick={(e) => {
          e.stopPropagation();
          onClose(toast.id);
        }}
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>
  );
};
