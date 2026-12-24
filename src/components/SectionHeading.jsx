import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, highlight, subtitle, centered = false }) {
  return (
    <motion.div
      className={`section-header ${centered ? 'centered' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">
        {title} {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </motion.div>
  );
}
