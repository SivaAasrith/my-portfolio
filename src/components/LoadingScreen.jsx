import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Animated ring */}
      <div style={{ position: 'relative', width: 100, height: 100 }}>
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            border: '3px solid rgba(59,130,246,0.2)',
            borderTopColor: '#3B82F6',
            borderRadius: '50%',
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        />
        <motion.div
          style={{
            position: 'absolute', inset: 12,
            border: '2px solid rgba(6,182,212,0.2)',
            borderTopColor: '#06B6D4',
            borderRadius: '50%',
          }}
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
        />
        {/* Initials */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '1.4rem',
          background: 'linear-gradient(135deg,#3B82F6,#38BDF8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          SA
        </div>
      </div>

      <motion.p
        style={{ marginTop: '1.5rem', color: '#94A3B8', fontSize: '0.85rem', letterSpacing: '0.1em' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading portfolio...
      </motion.p>
    </motion.div>
  );
}
