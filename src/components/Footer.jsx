import { ArrowUp, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

export function Footer({ onNavigate }) {
  const { profile } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <Code2 size={18} strokeWidth={2.4} />
          </span>
          <span>
            {profile.name}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <span className="footer-copy">
          © {year} {profile.name}
        </span>

        <div className="footer-actions">
          <SocialLinks variant="pills" size={16} />

          <button
            type="button"
            className="back-to-top"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
