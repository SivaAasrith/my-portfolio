import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import projects from '../data/projects';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay, ease: 'easeOut' },
});

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">Things I've built that I'm proud of</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginTop: '1rem',
        }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="glass project-card"
              {...fadeUp(i * 0.15)}
              style={{ padding: '2rem' }}
              id={`project-card-${project.id}`}
            >
              {/* Top row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: 56, height: 56, borderRadius: '14px',
                    background: project.gradient,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem',
                    boxShadow: `0 8px 24px ${project.color}40`,
                  }}
                >
                  {project.icon}
                </motion.div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank" rel="noopener noreferrer"
                      style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'rgba(148,163,184,0.1)',
                        border: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--muted)', fontSize: '1rem',
                        textDecoration: 'none', transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                    >
                      <FiGithub />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank" rel="noopener noreferrer"
                      style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'rgba(148,163,184,0.1)',
                        border: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--muted)', fontSize: '1rem',
                        textDecoration: 'none', transition: 'all 0.2s ease',
                      }}
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              {/* Title & subtitle */}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                {project.title}
              </h3>
              <p style={{ fontSize: '0.82rem', color: project.color, fontWeight: 600, marginBottom: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {project.subtitle}
              </p>

              {/* Description */}
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                {project.description}
              </p>

              {/* Features */}
              <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
                {project.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
                    <span style={{ color: project.color, fontWeight: 700, marginTop: '2px', flexShrink: 0 }}>▸</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech stack pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    padding: '0.25rem 0.75rem',
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}30`,
                    borderRadius: '50px',
                    fontSize: '0.75rem', fontWeight: 600,
                    color: project.color,
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* More projects CTA */}
        <motion.div
          {...fadeUp(0.35)}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <a
            href="https://github.com/SivaAasrith"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline"
            id="view-all-github"
          >
            <FiGithub /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
