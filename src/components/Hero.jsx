import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Download, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

const EMPTY_WORDS = [];

function useTypewriter(words = EMPTY_WORDS, options = {}) {
  const safeWords = Array.isArray(words) ? words : EMPTY_WORDS;
  const {
    typeSpeed = 75,
    deleteSpeed = 42,
    holdDelay = 1750,
    restartDelay = 280,
  } = options;

  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event) => setReducedMotion(Boolean(event?.matches));
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    }
    if (typeof media.addListener === 'function') {
      media.addListener(onChange);
      return () => media.removeListener(onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (!safeWords.length) return undefined;

    if (reducedMotion) {
      if (safeWords.length === 1) return undefined;
      const id = window.setInterval(() => {
        setWordIndex((prev) => (prev + 1) % safeWords.length);
      }, 2800);
      return () => window.clearInterval(id);
    }

    const currentWord = safeWords[wordIndex] || '';
    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charCount === currentWord.length) {
      delay = holdDelay;
    } else if (isDeleting && charCount === 0) {
      delay = restartDelay;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % safeWords.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    safeWords,
    wordIndex,
    charCount,
    isDeleting,
    reducedMotion,
    typeSpeed,
    deleteSpeed,
    holdDelay,
    restartDelay,
  ]);

  if (!safeWords.length) return { text: '', isTyping: false };
  const currentWord = safeWords[wordIndex] || '';
  if (reducedMotion) return { text: currentWord, isTyping: false };

  const isTyping = isDeleting || charCount < currentWord.length;
  return { text: currentWord.slice(0, charCount), isTyping };
}

const HERO_TAGLINE_HIGHLIGHT_PATTERN = /(creatively|intelligently|continuously)/gi;

function renderHighlightedHeroTagline(text) {
  const parts = String(text || '').split(HERO_TAGLINE_HIGHLIGHT_PATTERN);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <span key={idx} className="hero-tagline-highlight">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function Hero({ onNavigate }) {
  const { profile } = portfolioData;
  const [cvFeedback, setCvFeedback] = useState(false);
  const cvFeedbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cvFeedbackTimerRef.current) {
        window.clearTimeout(cvFeedbackTimerRef.current);
      }
    };
  }, []);

  const handleCvDownloadClick = () => {
    setCvFeedback(true);
    if (cvFeedbackTimerRef.current) {
      window.clearTimeout(cvFeedbackTimerRef.current);
    }
    cvFeedbackTimerRef.current = window.setTimeout(() => {
      setCvFeedback(false);
    }, 2200);
  };

  const fullHeroName = profile.heroName || profile.name;
  const { text: typedName, isTyping: isNameTyping } = useTypewriter([fullHeroName], {
    typeSpeed: 88,
    deleteSpeed: 36,
    holdDelay: 4200,
    restartDelay: 320,
  });
  const { text: typedRole } = useTypewriter(profile.roleTitles || [], {
    typeSpeed: 72,
    deleteSpeed: 40,
    holdDelay: 1600,
    restartDelay: 260,
  });

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1
            className="hero-name-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
            aria-label={`Hi, I'm ${fullHeroName}`}
          >
            <span className="hero-greeting-line">Hi, I&apos;m</span>
            <span className="hero-double-name">
              <span className="hero-name-echo" aria-hidden="true">
                {typedName}
                <span className="typed-cursor name-cursor" style={{ opacity: 0 }} />
              </span>
              <span className="hero-name-primary" aria-hidden="true">
                <span className="hero-name-gradient">{typedName}</span>
                <span
                  className={`typed-cursor name-cursor ${isNameTyping ? 'is-typing' : ''}`}
                />
              </span>
            </span>
          </motion.h1>

          <motion.p
            className="hero-role-subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.55 }}
            aria-label={(profile.roleTitles || []).join(', ')}
          >
            <span className="hero-role-typed" aria-hidden="true">
              {typedRole}
            </span>
            <span className="typed-cursor role-cursor" aria-hidden="true" />
          </motion.p>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.6 }}
          >
            {profile.heroIntro}
          </motion.p>

          {profile.heroTagline ? (
            <motion.p
              className="hero-tagline"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.39, duration: 0.55 }}
            >
              {renderHighlightedHeroTagline(profile.heroTagline)}
            </motion.p>
          ) : null}

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
          >
            <motion.a
              href={profile.cvUrl}
              download={profile.cvFileName}
              type="application/pdf"
              onClick={handleCvDownloadClick}
              className={`btn-primary hero-cv-btn ${cvFeedback ? 'is-downloaded' : ''}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Download CV (${profile.cvFileName})`}
            >
              {cvFeedback ? (
                <Check size={18} className="hero-cv-icon-done" aria-hidden="true" />
              ) : (
                <Download size={18} className="hero-cv-icon" aria-hidden="true" />
              )}
              <span>Download CV</span>
            </motion.a>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('contact')}
            >
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('projects')}
            >
              <span>Explore Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.55 }}
          >
            <span className="hero-social-label">Connect:</span>
            <SocialLinks variant="pills" size={18} />
            <motion.button
              type="button"
              className="hero-hire-btn"
              onClick={() => onNavigate('contact')}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              aria-label="Hire Me — scroll to Contact section"
            >
              <span>Hire Me</span>
              <ArrowUpRight size={14} className="hero-hire-icon" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="profile-stage">
            <motion.div
              className="profile-glow-aura"
              animate={{ scale: [1, 1.07, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
            <motion.div
              className="profile-orbit-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <div className="profile-frame-ring">
              <div className="profile-image-clip">
                <img
                  src={profile.photo}
                  alt={profile.photoAlt}
                  className="profile-photo"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
