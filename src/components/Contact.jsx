import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import config from '../config';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

const contactInfo = [
  { icon: <FiMail />, label: 'Email', value: config.email, href: `mailto:${config.email}`, color: '#3B82F6' },
  { icon: <FiLinkedin />, label: 'LinkedIn', value: config.linkedin, href: config.linkedinUrl, color: '#0077B5' },
  { icon: <FiGithub />, label: 'GitHub', value: `github.com/${config.github}`, href: config.githubUrl, color: '#E2E8F0' },
  { icon: <FiMapPin />, label: 'Location', value: config.location, href: null, color: '#06B6D4' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setSending(true);
    // EmailJS integration — add your service/template/public key here
    // await emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', e.target, 'PUBLIC_KEY');

    // Simulate send for now
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Message sent successfully! I\'ll get back to you soon. 🚀');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <section id="contact" style={{ padding: '6rem 2rem' }}>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1E293B', color: '#E2E8F0', border: '1px solid rgba(59,130,246,0.2)' }
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">I'd love to hear from you — let's collaborate!</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          marginTop: '1rem',
        }}>
          {/* Contact Info */}
          <motion.div {...fadeUp(0.1)}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>
              Contact Information
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {contactInfo.map(({ icon, label, value, href, color }) => (
                <motion.div
                  key={label}
                  className="glass"
                  whileHover={{ x: 6 }}
                  style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: '10px',
                    background: `${color}15`, border: `1px solid ${color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: color, fontSize: '1.1rem', flexShrink: 0,
                  }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.1rem' }}>
                      {label}
                    </p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" style={{
                        color: 'var(--text)', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 500,
                        transition: 'color 0.2s', wordBreak: 'break-all',
                      }}
                        onMouseEnter={e => e.target.style.color = color}
                        onMouseLeave={e => e.target.style.color = 'var(--text)'}
                      >
                        {value}
                      </a>
                    ) : (
                      <p style={{ fontSize: '0.88rem', fontWeight: 500, margin: 0 }}>{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Availability note */}
            <motion.div
              className="glass"
              {...fadeUp(0.3)}
              style={{ padding: '1.25rem', borderLeft: '3px solid #22C55E' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', display: 'inline-block', animation: 'pulse 2s infinite' }} />
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#4ADE80' }}>Available for Opportunities</span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                Currently open to internships, project collaborations, and entry-level roles in software development and cloud engineering.
              </p>
            </motion.div>

            <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }`}</style>
          </motion.div>

          {/* Contact Form */}
          <motion.div {...fadeUp(0.2)}>
            <motion.form
              className="glass"
              onSubmit={handleSubmit}
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
              id="contact-form"
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>Send a Message</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.4rem', display: 'block' }}>
                    Name *
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    id="contact-name"
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.4rem', display: 'block' }}>
                    Email *
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    id="contact-email"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.4rem', display: 'block' }}>
                  Subject
                </label>
                <input
                  className="form-input"
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  id="contact-subject"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500, marginBottom: '0.4rem', display: 'block' }}>
                  Message *
                </label>
                <textarea
                  className="form-input"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  style={{ resize: 'vertical', minHeight: 120 }}
                  id="contact-message"
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                disabled={sending}
                style={{ justifyContent: 'center', opacity: sending ? 0.7 : 1 }}
                id="contact-submit"
              >
                {sending ? (
                  <>
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} style={{ display: 'inline-block' }}>
                      ⚙️
                    </motion.span>
                    Sending...
                  </>
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
