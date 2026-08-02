import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import config from '../config';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

const timelineItems = [
  {
    period: '2023 – 2027',
    title: config.degree,
    institution: config.university,
    location: config.university_location,
    major: config.major,
    specialization: config.specialization2,
    board: null,
    details: [
      'Specialization in Cloud Infrastructure & Engineering',
      'Relevant coursework: Data Structures, DBMS, Cloud Computing, OOP, OS',
      'Built HireNeuron — AI-powered job matching platform',
      'AWS Certified Cloud Practitioner & Salesforce AI Associate',
    ],
    status: 'Pursuing',
    icon: '🎓',
    color: '#3B82F6',
  },
  {
    period: '2021 – 2023',
    title: 'Intermediate (11th & 12th)',
    institution: 'Narayana Junior College',
    location: 'Andhra Pradesh, India',
    major: 'MPC — Mathematics, Physics & Chemistry',
    specialization: null,
    board: 'AP State Board (BIEAP)',
    details: [
      'Completed MPC stream with strong academic performance',
      'Built strong foundation in Mathematics and Sciences',
      'Developed analytical and problem-solving skills',
    ],
    status: 'Completed',
    icon: '📗',
    color: '#06B6D4',
  },
  {
    period: 'Passed 2021',
    title: 'SSC (10th Grade)',
    institution: 'Sri Chaitanya EM High School',
    location: 'Atmakur, Nellore, Andhra Pradesh',
    major: 'General Studies',
    specialization: null,
    board: 'AP State Board (BSEAP)',
    details: [
      'Completed schooling with distinction',
      'Strong academic record in core subjects',
    ],
    status: 'Completed',
    icon: '🏫',
    color: '#38BDF8',
  },
];

export default function Education() {
  return (
    <section id="education" style={{ padding: '6rem 2rem', background: 'rgba(30,41,59,0.15)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">My <span className="gradient-text">Education</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">Academic journey and qualifications</p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '3rem', marginTop: '2rem' }}>
          {/* Line */}
          <div className="timeline-line" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {timelineItems.map((item, i) => (
              <motion.div
                key={i}
                style={{ position: 'relative' }}
                {...fadeUp(i * 0.15)}
              >
                {/* Dot */}
                <div className="timeline-dot" style={{ top: '0.8rem', background: `linear-gradient(135deg, ${item.color}, #38BDF8)` }} />

                {/* Card */}
                <motion.div
                  className="glass"
                  whileHover={{ x: 6 }}
                  style={{ padding: '1.8rem', marginLeft: '1.5rem' }}
                >
                  {/* Header row */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '1.8rem' }}>{item.icon}</span>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                          {item.title}
                        </h3>
                        <p style={{ color: item.color, fontWeight: 600, fontSize: '0.9rem' }}>
                          {item.institution}
                        </p>
                      </div>
                    </div>
                    <span style={{
                      padding: '0.3rem 0.9rem',
                      background: item.status === 'Pursuing' ? 'rgba(59,130,246,0.12)' : 'rgba(34,197,94,0.1)',
                      border: `1px solid ${item.status === 'Pursuing' ? 'rgba(59,130,246,0.3)' : 'rgba(34,197,94,0.3)'}`,
                      borderRadius: '50px',
                      fontSize: '0.75rem', fontWeight: 600,
                      color: item.status === 'Pursuing' ? '#60A5FA' : '#4ADE80',
                    }}>
                      {item.status}
                    </span>
                  </div>

                  {/* Location & Period */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginBottom: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
                      <FiCalendar style={{ color: item.color }} /> {item.period}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
                      <FiMapPin style={{ color: item.color }} /> {item.location}
                    </span>
                  </div>

                  {/* Major, Specialization & Board */}
                  <div style={{ marginBottom: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span style={{
                      padding: '0.25rem 0.8rem',
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}30`,
                      borderRadius: '6px',
                      fontSize: '0.8rem', fontWeight: 500, color: item.color,
                    }}>
                      {item.major}
                    </span>
                    {item.specialization && (
                      <span style={{
                        padding: '0.25rem 0.8rem',
                        background: 'rgba(56,189,248,0.08)',
                        border: '1px solid rgba(56,189,248,0.2)',
                        borderRadius: '6px',
                        fontSize: '0.8rem', fontWeight: 500, color: '#38BDF8',
                      }}>
                        {item.specialization}
                      </span>
                    )}
                    {item.board && (
                      <span style={{
                        padding: '0.25rem 0.8rem',
                        background: 'rgba(168,85,247,0.08)',
                        border: '1px solid rgba(168,85,247,0.2)',
                        borderRadius: '6px',
                        fontSize: '0.8rem', fontWeight: 500, color: '#A855F7',
                      }}>
                        🏛 {item.board}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {item.details.map((d, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.86rem', color: 'var(--muted)' }}>
                        <span style={{ color: item.color, fontWeight: 700, marginTop: '1px', flexShrink: 0 }}>▸</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
