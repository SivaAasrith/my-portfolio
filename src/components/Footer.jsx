import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import config from '../config';
import { Link } from 'react-scroll';

const navLinks = [
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'projects', label: 'Projects' },
  { to: 'education', label: 'Education' },
  { to: 'certifications', label: 'Certifications' },
  { to: 'github', label: 'GitHub' },
  { to: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer style={{
      padding: '3rem 2rem 2rem',
      borderTop: '1px solid var(--border)',
      background: 'rgba(15,23,42,0.6)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center',
          gap: '1.5rem', marginBottom: '2rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.3rem' }}>
              <span className="gradient-text">{config.initials}</span>
              <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.85rem', marginLeft: '0.4rem' }}>Portfolio</span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', maxWidth: 260 }}>
              Building scalable software and cloud solutions.
            </p>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem' }}>
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true} duration={600} offset={-70}
                style={{
                  fontSize: '0.85rem', color: 'var(--muted)', cursor: 'pointer',
                  textDecoration: 'none', transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--muted)'}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[
              { href: config.githubUrl, icon: <FiGithub />, label: 'GitHub' },
              { href: config.linkedinUrl, icon: <FiLinkedin />, label: 'LinkedIn', color: '#0077B5' },
              { href: `mailto:${config.email}`, icon: <FiMail />, label: 'Email' },
            ].map(s => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank" rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ y: -3, scale: 1.1 }}
                style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'rgba(148,163,184,0.08)',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--muted)', fontSize: '1rem',
                  textDecoration: 'none', transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = s.color || 'var(--accent)';
                  e.currentTarget.style.borderColor = s.color || 'var(--accent)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--muted)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom line */}
        <div style={{
          borderTop: '1px solid var(--border)', paddingTop: '1.5rem',
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem',
        }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
            © {new Date().getFullYear()} {config.shortName}. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Built with <FiHeart style={{ color: '#F43F5E' }} /> using React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
