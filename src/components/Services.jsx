import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layout,
  Smartphone,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const SERVICE_ICONS = {
  Globe,
  Smartphone,
  Database,
  Layout,
  Code2,
  BrainCircuit,
};

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What I Do"
          title="Core Capabilities &"
          highlight="Focus Areas"
          subtitle="Hands-on software development across web, mobile, and databases while steadily growing in data analytics and AI."
        />

        <div className="services-grid">
          {portfolioData.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Code2;
            return (
              <motion.article
                key={service.title}
                className="glass-card service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <div className="service-head">
                  <div className="service-icon-box" aria-hidden="true">
                    <Icon size={23} />
                  </div>
                  <span className="service-badge">{service.badge}</span>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
