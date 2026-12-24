import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, ExternalLink, Eye, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(portfolioData.projects.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleCardKeyDown = (event, project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveProject(project);
    }
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="My Projects"
          title="Practical"
          highlight="Software Builds"
          subtitle="Academic and real-world inspired web, mobile, and management applications built across my undergraduate journey."
        />

        <div className="filter-bar" role="tablist" aria-label="Project categories">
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
                    layoutId="projects-tab-bg"
                    className="filter-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                className="glass-card project-card project-card-clickable"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
                whileHover={{ y: -6 }}
                onClick={() => setActiveProject(project)}
                onKeyDown={(event) => handleCardKeyDown(event, project)}
                role="button"
                tabIndex={0}
                aria-label={`Open overview for ${project.title}`}
              >
                <div className="project-media">
                  <img src={project.image} alt={`${project.title} visual preview`} loading="lazy" />
                  <span className="project-category-chip">{project.category}</span>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="tech-stack">
                    {project.technologies.map((tech) => (
                      <span className="tech-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-link-btn overview"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(project);
                      }}
                      aria-label={`Open Overview for ${project.title}`}
                    >
                      <Eye size={15} />
                      <span>Overview</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn github"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} GitHub repository`}
                      >
                        <Github size={15} />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="project-link-btn github is-disabled"
                        onClick={(e) => e.stopPropagation()}
                        aria-disabled="true"
                        aria-label={`GitHub repository unavailable for ${project.title}`}
                        title="GitHub repository unavailable"
                      >
                        <Github size={15} />
                        <span>GitHub</span>
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn demo project-link-primary-slot"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} live demo`}
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="project-link-btn demo coming-soon project-link-primary-slot"
                        onClick={(e) => e.stopPropagation()}
                        aria-disabled="true"
                        aria-label={`Demo coming soon for ${project.title}`}
                        title="No live deployment available yet"
                      >
                        <Clock size={15} />
                        <span>Demo Coming Soon</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
