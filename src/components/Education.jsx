import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education &"
          highlight="Qualifications"
          subtitle="Formal university education and foundational computing and English training."
        />

        <div className="education-grid">
          {portfolioData.education.map((edu, index) => (
            <motion.article
              key={edu.degree}
              className="glass-card education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="education-top">
                <div className="pillar-icon" aria-hidden="true">
                  <GraduationCap size={22} />
                </div>
                <span className="service-badge">{edu.status}</span>
              </div>

              <h3 className="education-degree">{edu.degree}</h3>
              <div className="education-institution">{edu.institution}</div>
              <div className="education-affiliation">{edu.affiliation}</div>
              <p className="education-desc">{edu.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
