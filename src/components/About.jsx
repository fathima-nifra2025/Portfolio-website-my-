import { motion } from 'framer-motion';
import { Compass, GraduationCap, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const FOCUS_ICONS = {
  GraduationCap,
  Target,
  Compass,
};

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Academic Journey &"
          highlight="Engineering Focus"
          subtitle="Passionate about transforming real-world requirements into clean, dependable software."
        />

        <div className="about-grid">
          <motion.div
            className="glass-card about-story"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <h3>{about.headline}</h3>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="about-pillars">
            {about.focusAreas.map((pillar, index) => {
              const Icon = FOCUS_ICONS[pillar.icon] || Compass;
              return (
                <motion.article
                  key={pillar.title}
                  className="glass-card pillar-card"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="pillar-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4>{pillar.title}</h4>
                    <div className="pillar-subtitle">{pillar.subtitle}</div>
                    <p>{pillar.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
