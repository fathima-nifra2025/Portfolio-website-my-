import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Awards } from './components/Awards';
import { Articles } from './components/Articles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Snowfall } from './components/Snowfall';
import './App.css';

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'projects',
  'skills',
  'education',
  'awards',
  'articles',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Snowfall />
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
        <main>
          <Hero onNavigate={handleNavigate} />
          <About />
          <Services />
          <Projects />
          <Skills />
          <Education />
          <Awards />
          <Articles />
          <Contact />
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
