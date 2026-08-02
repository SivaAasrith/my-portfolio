import { motion } from 'framer-motion';
import skills from '../data/skills';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '6rem 2rem',
        background: 'rgba(30,41,59,0.15)',
        position: 'relative',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.04) 0%, transparent 70%)',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">Technologies I work with</p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {skills.map((group, gi) => (
            <motion.div key={group.category} {...fadeUp(gi * 0.08)}>
              {/* Category header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>
                  {group.category}
                </h3>
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              </div>

              {/* Skill tags grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                gap: '0.75rem',
              }}>
                {group.items.map((skill, si) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="skill-tag"
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: gi * 0.05 + si * 0.06 }}
                      whileHover={{ y: -4 }}
                      title={skill.name}
                    >
                      <Icon style={{ fontSize: '1.8rem', color: skill.color }} />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating badges at bottom */}
        <motion.div
          {...fadeUp(0.5)}
          style={{
            marginTop: '4rem',
            display: 'flex', flexWrap: 'wrap',
            gap: '0.75rem', justifyContent: 'center',
          }}
        >
          {['Problem Solving', 'Clean Code', 'System Design', 'REST APIs', 'Agile Mindset', 'Cloud-Native', 'OOP'].map(badge => (
            <span key={badge} style={{
              padding: '0.4rem 1rem',
              background: 'rgba(59,130,246,0.07)',
              border: '1px solid rgba(59,130,246,0.18)',
              borderRadius: '50px',
              fontSize: '0.8rem', fontWeight: 500,
              color: 'var(--muted)',
            }}>
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
