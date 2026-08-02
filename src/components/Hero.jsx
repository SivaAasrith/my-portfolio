import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiDownload, FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link } from 'react-scroll';
import config from '../config';

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '8rem 2rem 4rem',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background */}
      <div className="hero-bg" />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '15%', right: '10%',
          width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          position: 'absolute', bottom: '20%', left: '5%',
          width: 200, height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', textAlign: 'center', maxWidth: 800 }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1.2rem',
            background: 'rgba(59,130,246,0.1)',
            border: '1px solid rgba(59,130,246,0.25)',
            borderRadius: '50px',
            fontSize: '0.82rem', fontWeight: 500,
            color: 'var(--accent)',
            marginBottom: '1.5rem',
            letterSpacing: '0.04em',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Available for Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: 'clamp(2.2rem, 6vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          Hi, I'm{' '}
          <span className="gradient-text">Siva Aasrith</span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            fontWeight: 600,
            color: 'var(--secondary)',
            minHeight: '2.2rem',
            marginBottom: '1.25rem',
          }}
        >
          <TypeAnimation
            sequence={[
              'Cloud Infrastructure Engineer',
              2000,
              'Full Stack Developer',
              2000,
              'AWS Solutions Builder',
              2000,
              'Spring Boot Developer',
              2000,
              'Computer Science Student',
              2000,
            ]}
            wrapper="span"
            repeat={Infinity}
            speed={55}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
            color: 'var(--muted)',
            maxWidth: 580,
            margin: '0 auto 2.5rem',
            lineHeight: 1.8,
          }}
        >
          {config.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
            justifyContent: 'center', marginBottom: '3rem',
          }}
        >
          <a
            href="/resume.pdf"
            download="resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            id="hero-resume-btn"
          >
            <FiDownload /> Download Resume
          </a>
          <Link to="projects" smooth duration={600} offset={-70}>
            <button className="btn-outline" id="hero-projects-btn">
              View Projects
            </button>
          </Link>
          <a href={config.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" id="hero-github-btn">
            <FiGithub /> GitHub
          </a>
          <a href={config.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-outline" id="hero-linkedin-btn" style={{ borderColor: '#0077B5', color: '#0077B5' }}>
            <FiLinkedin /> LinkedIn
          </a>
          <Link to="contact" smooth duration={600} offset={-70}>
            <button className="btn-outline" id="hero-contact-btn" style={{ borderColor: 'var(--secondary)', color: 'var(--secondary)' }}>
              <FiMail /> Contact Me
            </button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Link to="about" smooth duration={600} offset={-70} style={{ cursor: 'pointer' }}>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '0.3rem', color: 'var(--muted)', fontSize: '0.75rem',
                letterSpacing: '0.1em',
              }}
            >
              <span>SCROLL</span>
              <FiArrowDown style={{ fontSize: '1rem' }} />
            </motion.div>
          </Link>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
