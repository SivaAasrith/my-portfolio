import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { Link } from 'react-scroll';
import config from '../config';

const navLinks = [
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'projects', label: 'Projects' },
  { to: 'education', label: 'Education' },
  { to: 'certifications', label: 'Certs' },
  { to: 'github', label: 'GitHub' },
  { to: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      id="navbar"
    >
      {/* Logo */}
      <motion.div
        style={{ fontWeight: 800, fontSize: '1.25rem', cursor: 'default' }}
        whileHover={{ scale: 1.05 }}
      >
        <span className="gradient-text">{config.initials}</span>
        <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.85rem', marginLeft: '0.4rem' }}>
          Portfolio
        </span>
      </motion.div>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
           className="hidden-mobile">
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            smooth={true}
            duration={600}
            offset={-70}
            spy={true}
            activeClass="nav-active"
            style={{
              padding: '0.4rem 0.9rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 500,
              color: 'var(--muted)',
              cursor: 'pointer',
              transition: 'color 0.2s ease, background 0.2s ease',
              textDecoration: 'none',
            }}
            onMouseEnter={e => {
              e.target.style.color = 'var(--accent)';
              e.target.style.background = 'rgba(56,189,248,0.08)';
            }}
            onMouseLeave={e => {
              e.target.style.color = 'var(--muted)';
              e.target.style.background = 'transparent';
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Theme Toggle */}
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'rgba(56,189,248,0.08)',
            border: '1px solid var(--border)',
            borderRadius: '50%',
            width: 38, height: 38,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--accent)', fontSize: '1rem',
          }}
          aria-label="Toggle theme"
          id="theme-toggle"
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </motion.button>

        {/* Mobile Menu Toggle */}
        <motion.button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'transparent', border: 'none',
            color: 'var(--text)', fontSize: '1.4rem', cursor: 'pointer',
            display: 'none',
          }}
          aria-label="Open menu"
          id="mobile-menu-toggle"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(15,23,42,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              padding: '1rem',
              display: 'flex', flexDirection: 'column', gap: '0.5rem',
            }}
            id="mobile-menu"
          >
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                duration={600}
                offset={-70}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          #mobile-menu-toggle { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
