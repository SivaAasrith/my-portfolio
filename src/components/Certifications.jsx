import { motion } from 'framer-motion';
import certifications from '../data/certifications';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">
            <span className="gradient-text">Certifications</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">Industry-recognized credentials</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginTop: '1rem',
        }}>
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="glass cert-card"
              {...fadeUp(i * 0.15)}
              whileHover={{ y: -8, boxShadow: `0 16px 48px ${cert.color}30` }}
              style={{ padding: '2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
              id={`cert-card-${cert.id}`}
            >
              {/* Background glow */}
              <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: '150%', height: '60%',
                background: `radial-gradient(ellipse at center, ${cert.color}12 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 3, background: cert.gradient,
              }} />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.4 }}
                style={{
                  width: 80, height: 80, borderRadius: '20px',
                  background: cert.gradient,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2.5rem', margin: '0 auto 1.25rem',
                  boxShadow: `0 8px 24px ${cert.color}40`,
                }}
              >
                {cert.icon}
              </motion.div>

              {/* Content */}
              <div style={{
                display: 'inline-block',
                padding: '0.2rem 0.75rem',
                background: `${cert.color}15`,
                border: `1px solid ${cert.color}30`,
                borderRadius: '50px',
                fontSize: '0.72rem', fontWeight: 600,
                color: cert.color,
                textTransform: 'uppercase', letterSpacing: '0.08em',
                marginBottom: '0.75rem',
              }}>
                {cert.issuer}
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.4 }}>
                {cert.name}
              </h3>

              <p style={{ color: 'var(--muted)', fontSize: '0.87rem', lineHeight: 1.75 }}>
                {cert.description}
              </p>

              {/* Verified badge */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '0.4rem', marginTop: '1.25rem',
                fontSize: '0.78rem', color: '#4ADE80', fontWeight: 600,
              }}>
                <span>✓</span> Certified
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
