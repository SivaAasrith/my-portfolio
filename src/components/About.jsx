import { motion } from 'framer-motion';
import { FiMapPin, FiMail, FiGithub, FiCode, FiCloud } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi';
import config from '../config';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

const highlights = [
  { icon: <FiCode />, label: 'Stack', value: 'Python, Java, React, Spring Boot' },
  { icon: <FiCloud />, label: 'Cloud', value: 'AWS Certified Cloud Practitioner' },
  { icon: <HiAcademicCap />, label: 'Degree', value: 'B.Tech CSE — Cloud Specialization' },
  { icon: <FiMapPin />, label: 'Location', value: config.location },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '6rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      <motion.div {...fadeUp()}>
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        <div className="section-divider" />
        <p className="section-subtitle">Who I am and what drives me</p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2.5rem',
        alignItems: 'start',
        marginTop: '1rem',
      }}>
        {/* Left — Bio */}
        <motion.div {...fadeUp(0.1)}>
          {/* Avatar */}
          <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                width: 88, height: 88, borderRadius: '50%',
                background: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.2rem', fontWeight: 800, color: '#fff',
                flexShrink: 0,
                boxShadow: '0 0 0 4px rgba(59,130,246,0.2)',
              }}
            >
              SA
            </motion.div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                {config.shortName}
              </h3>
              <p style={{ color: 'var(--accent)', fontSize: '0.88rem', fontWeight: 500 }}>
                {config.role}
              </p>
              <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
                {config.specialization}
              </p>
            </div>
          </div>

          {/* Bio Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.95rem' }}>
              I'm a passionate Computer Science Engineering student at{' '}
              <strong style={{ color: 'var(--text)' }}>{config.university}</strong> with a
              specialization in Cloud Infrastructure & Engineering, expected to graduate in{' '}
              <strong style={{ color: 'var(--text)' }}>{config.graduationYear}</strong>.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.95rem' }}>
              I build end-to-end software solutions — from crafting responsive frontends with React
              to designing robust backends with Spring Boot and Java. My cloud journey led me to earn
              the <strong style={{ color: 'var(--accent)' }}>AWS Certified Cloud Practitioner</strong>{' '}
              credential, and I actively apply cloud-native principles in my projects.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.95rem' }}>
              My flagship project, <strong style={{ color: 'var(--text)' }}>HireNeuron</strong>, is
              an AI-powered job-matching platform built with React and Spring Boot — combining my
              love for clean architecture and meaningful problem-solving. I'm driven by building
              things that matter, writing clean code, and continuously leveling up my skills.
            </p>
          </div>

          {/* Quick info pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.5rem' }}>
            {['Open to Internships', 'AWS Certified', 'Remote Friendly', 'Team Player'].map(tag => (
              <span key={tag} style={{
                padding: '0.3rem 0.9rem',
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
                borderRadius: '50px',
                fontSize: '0.78rem',
                fontWeight: 500,
                color: 'var(--accent)',
              }}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right — Highlights Grid */}
        <motion.div {...fadeUp(0.2)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {highlights.map(({ icon, label, value }, i) => (
            <motion.div
              key={label}
              className="glass"
              whileHover={{ scale: 1.02, borderColor: 'var(--accent)' }}
              style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
              {...fadeUp(0.2 + i * 0.07)}
            >
              <div style={{
                width: 44, height: 44, borderRadius: '10px',
                background: 'rgba(59,130,246,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent)', fontSize: '1.1rem', flexShrink: 0,
              }}>
                {icon}
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.15rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {label}
                </p>
                <p style={{ fontSize: '0.92rem', fontWeight: 600

 }}>
                  {value}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Objective card */}
          <motion.div
            className="glass"
            {...fadeUp(0.45)}
            style={{ padding: '1.5rem', borderLeft: '3px solid var(--primary)' }}
          >
            <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.6rem' }}>
              🎯 Objective
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.9rem' }}>
              To secure a challenging internship or entry-level role where I can contribute my
              skills in cloud computing, full-stack development, and AI-driven solutions while
              growing as a software professional.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
