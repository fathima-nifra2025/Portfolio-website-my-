import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Target,
  UserCheck,
  X,
} from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const overviewText = project?.overview || project?.description || '';
  const objectives = Array.isArray(project?.objectives) ? project.objectives : [];
  const highlights = Array.isArray(project?.highlights) ? project.highlights : [];
  const technologies = Array.isArray(project?.technologies) ? project.technologies : [];
  const contributions = Array.isArray(project?.contributions) ? project.contributions : [];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="modal-panel project-modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project overview"
            >
              <X size={18} />
            </button>

            <div className="project-modal-header">
              <span className="section-eyebrow" style={{ marginBottom: '10px' }}>
                {project.category}
              </span>
              <h3 id="project-modal-title" className="section-title" style={{ fontSize: '1.65rem' }}>
                {project.title}
              </h3>
              {project.role ? (
                <div className="project-modal-role-pill">
                  <UserCheck size={14} aria-hidden="true" />
                  <span>{project.role}</span>
                </div>
              ) : null}
            </div>

            {project.image ? (
              <div className="project-modal-section">
                <h4 className="project-modal-heading">
                  <Layers size={16} aria-hidden="true" />
                  <span>Screenshots</span>
                </h4>
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="modal-cover"
                  style={{ margin: '10px 0 0' }}
                />
              </div>
            ) : null}

            <div className="project-modal-section">
              <h4 className="project-modal-heading">
                <Target size={16} aria-hidden="true" />
                <span>Project Overview</span>
              </h4>
              <p className="project-modal-copy">{overviewText}</p>

              {objectives.length > 0 ? (
                <div className="project-modal-subblock">
                  <h5 className="project-modal-subheading">Objectives</h5>
                  <ul className="modal-highlights project-modal-list">
                    {objectives.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {project.problemStatement ? (
              <div className="project-modal-section">
                <h4 className="project-modal-heading">
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>Problem Statement</span>
                </h4>
                <p className="project-modal-copy">{project.problemStatement}</p>
              </div>
            ) : null}

            {highlights.length > 0 ? (
              <div className="project-modal-section">
                <h4 className="project-modal-heading">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Key Features</span>
                </h4>
                <ul className="modal-highlights project-modal-list">
                  {highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {technologies.length > 0 ? (
              <div className="project-modal-section">
                <h4 className="project-modal-heading">
                  <Code2 size={16} aria-hidden="true" />
                  <span>Technologies Used</span>
                </h4>
                <div className="tech-stack" style={{ marginBottom: 0 }}>
                  {technologies.map((tech) => (
                    <span className="tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {project.role || contributions.length > 0 ? (
              <div className="project-modal-section">
                <h4 className="project-modal-heading">
                  <UserCheck size={16} aria-hidden="true" />
                  <span>My Role &amp; Contributions</span>
                </h4>
                {project.role ? (
                  <p className="project-modal-copy" style={{ fontWeight: 600, color: 'var(--accent-rose)' }}>
                    {project.role}
                  </p>
                ) : null}
                {contributions.length > 0 ? (
                  <ul className="modal-highlights project-modal-list">
                    {contributions.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            <div className="project-actions project-modal-actions">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn github"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="project-link-btn github is-disabled"
                  aria-disabled="true"
                  title="GitHub repository unavailable"
                >
                  <Github size={16} />
                  <span>GitHub Unavailable</span>
                </button>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn demo project-link-primary-slot"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="project-link-btn demo coming-soon project-link-primary-slot"
                  aria-disabled="true"
                  title="No live deployment available yet"
                >
                  <Clock size={15} />
                  <span>Demo Coming Soon</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
