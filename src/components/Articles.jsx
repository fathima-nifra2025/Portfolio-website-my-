import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ArticleModal } from './ArticleModal';

export function Articles() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section id="articles" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Articles & Learning"
          title="Study Notes &"
          highlight="Learning Logs"
          subtitle="Reflections, practical tutorials, and notes from building undergraduate software projects and exploring new technologies."
        />

        <div className="articles-grid">
          {portfolioData.articles.map((article, index) => (
            <motion.article
              key={article.id}
              className="glass-card article-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="article-meta">
                <span className="article-topic">{article.topic}</span>
                <span>{article.date}</span>
              </div>

              <h3 className="article-title">{article.title}</h3>
              <p className="article-excerpt">{article.excerpt}</p>

              <div className="article-footer">
                <span className="achievement-year">
                  <Clock size={14} />
                  <span>{article.readTime}</span>
                </span>
                <button
                  type="button"
                  className="read-article-btn"
                  onClick={() => setSelectedArticle(article)}
                >
                  <span>Read Note</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </section>
  );
}
