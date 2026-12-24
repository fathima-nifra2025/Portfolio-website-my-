import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, X } from 'lucide-react';

export function ArticleModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close article reader"
            >
              <X size={18} />
            </button>

            <span className="section-eyebrow">{article.topic}</span>
            <h3 id="article-modal-title" className="section-title" style={{ fontSize: '1.65rem' }}>
              {article.title}
            </h3>

            <div className="article-meta" style={{ justifyContent: 'flex-start', gap: '16px' }}>
              <span>{article.date}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} />
                {article.readTime}
              </span>
            </div>

            <div className="article-body-content">
              {article.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
              {article.codeSnippet ? (
                <pre className="article-code-block">
                  <code>{article.codeSnippet}</code>
                </pre>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
