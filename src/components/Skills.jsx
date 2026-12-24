import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Braces,
  Coffee,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Layers,
  Palette,
  Server,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const SKILL_ICONS = {
  BarChart3,
  FileCode2,
  Palette,
  Braces,
  Layers,
  Smartphone,
  Zap,
  Terminal,
  Coffee,
  Server,
  Flame,
  Database,
  GitBranch,
  Github,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolioData.skills.map((s) => s.category)));
    return ['All', ...unique];
  }, []);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return portfolioData.skills;
    return portfolioData.skills.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Technical"
          highlight="Toolkit"
          subtitle="Strong hands-on proficiency across web, mobile, backend, databases, data visualization, and version control."
        />

        <div className="filter-bar" role="tablist" aria-label="Skill categories">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-tab ${active ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {active ? (
                  <motion.span
                    layoutId="skills-tab-bg"
                    className="filter-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = SKILL_ICONS[skill.icon] || Terminal;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  className="glass-card skill-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
                  whileHover={{ y: -4 }}
                >
                  <div className="skill-top">
                    <div className="skill-identity">
                      <div className="skill-icon-box" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div>
                        <div className="skill-name">{skill.name}</div>
                        <div className="skill-category">{skill.category}</div>
                      </div>
                    </div>
                    <span className="skill-status-pill">{skill.status}</span>
                  </div>

                  <div className="skill-bar-meta">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div
                    className="skill-bar-track"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency ${skill.level} percent (${skill.status})`}
                  >
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
