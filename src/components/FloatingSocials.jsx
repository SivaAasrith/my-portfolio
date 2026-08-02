import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import config from '../config';

const socials = [
  { href: config.githubUrl, icon: <FiGithub />, label: 'GitHub', color: '#E2E8F0' },
  { href: config.linkedinUrl, icon: <FiLinkedin />, label: 'LinkedIn', color: '#0077B5' },
  { href: `mailto:${config.email}`, icon: <FiMail />, label: 'Email', color: '#3B82F6' },
];

export default function FloatingSocials() {
  return (
    <div className="floating-socials" id="floating-socials">
      {socials.map((s, i) => (
        <motion.a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="social-icon-btn"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
          whileHover={{ x: 4, color: s.color, borderColor: s.color }}
          title={s.label}
        >
          {s.icon}
        </motion.a>
      ))}
    </div>
  );
}
