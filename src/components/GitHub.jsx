import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiUsers, FiBookOpen, FiStar, FiExternalLink } from 'react-icons/fi';
import axios from 'axios';
import config from '../config';

const GITHUB_USER = config.github;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

// Language → color map
const langColors = {
  JavaScript: '#F7DF1E', TypeScript: '#3178C6', Python: '#3776AB',
  Java: '#B07219', HTML: '#E34F26', CSS: '#1572B6',
  Shell: '#89E051', Go: '#00ADD8', Rust: '#DEA584',
  'C++': '#F34B7D', C: '#555555', Other: '#94A3B8',
};

export default function GitHub() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [langStats, setLangStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          axios.get(`https://api.github.com/users/${GITHUB_USER}`),
          axios.get(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
        ]);

        setUserData(userRes.data);
        setRepos(reposRes.data);

        // Aggregate language bytes
        const langCount = {};
        let total = 0;
        await Promise.allSettled(
          reposRes.data.slice(0, 20).map(r =>
            axios.get(r.languages_url).then(res => {
              Object.entries(res.data).forEach(([lang, bytes]) => {
                langCount[lang] = (langCount[lang] || 0) + bytes;
                total += bytes;
              });
            })
          )
        );

        // Build percentage map, top 6
        const sorted = Object.entries(langCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([lang, bytes]) => ({ lang, pct: Math.round((bytes / total) * 100) }));
        setLangStats(sorted);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const statCards = userData
    ? [
        { label: 'Repositories', value: userData.public_repos, icon: <FiBookOpen />, color: '#3B82F6' },
        { label: 'Followers', value: userData.followers, icon: <FiUsers />, color: '#06B6D4' },
        { label: 'Following', value: userData.following, icon: <FiStar />, color: '#38BDF8' },
        { label: 'Public Gists', value: userData.public_gists, icon: <FiGithub />, color: '#818CF8' },
      ]
    : [];

  return (
    <section id="github" style={{ padding: '6rem 2rem', background: 'rgba(30,41,59,0.15)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div {...fadeUp()}>
          <h2 className="section-title">
            <span className="gradient-text">GitHub</span> Activity
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">My open source contributions & activity</p>
        </motion.div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              style={{ display: 'inline-block', fontSize: '2rem', marginBottom: '1rem' }}
            >
              ⚙️
            </motion.div>
            <p>Fetching GitHub data...</p>
          </div>
        )}

        {error && (
          <motion.div
            {...fadeUp(0.1)}
            className="glass"
            style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)', marginTop: '1rem' }}
          >
            <p style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⚠️</p>
            <p>Could not load GitHub data. View profile directly:</p>
            <a href={config.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
              <FiGithub /> {config.githubUrl}
            </a>
          </motion.div>
        )}

        {!loading && !error && userData && (
          <>
            {/* Profile card */}
            <motion.div
              {...fadeUp(0.1)}
              className="glass"
              style={{ padding: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}
            >
              <img
                src={userData.avatar_url}
                alt={`${GITHUB_USER} GitHub avatar`}
                style={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid var(--primary)', objectFit: 'cover' }}
              />
              <div style={{ flex: 1, minWidth: 200 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{userData.name || GITHUB_USER}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.88rem', margin: '0.25rem 0' }}>@{userData.login}</p>
                {userData.bio && <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{userData.bio}</p>}
              </div>
              <a
                href={config.githubUrl}
                target="_blank" rel="noopener noreferrer"
                className="btn-outline"
                id="github-profile-link"
                style={{ alignSelf: 'center' }}
              >
                <FiExternalLink /> View Profile
              </a>
            </motion.div>

            {/* Stats grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              {statCards.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="glass stat-card"
                  {...fadeUp(0.15 + i * 0.06)}
                  whileHover={{ y: -4 }}
                >
                  <div style={{ fontSize: '1.4rem', color: s.color, marginBottom: '0.5rem' }}>{s.icon}</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500 }}>{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Contribution Graph embed */}
            <motion.div {...fadeUp(0.3)} className="glass" style={{ padding: '1.5rem', marginBottom: '2rem', overflow: 'hidden' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                Contribution Activity
              </h4>
              <div style={{ overflowX: 'auto' }}>
                <img
                  src={`https://ghchart.rshah.org/3B82F6/${GITHUB_USER}`}
                  alt="GitHub Contribution Graph"
                  style={{ width: '100%', minWidth: 500, borderRadius: '8px', filter: 'hue-rotate(0deg)' }}
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Top Languages */}
            {langStats.length > 0 && (
              <motion.div {...fadeUp(0.4)} className="glass" style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                  Top Languages
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {langStats.map(({ lang, pct }) => (
                    <div key={lang}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.85rem' }}>
                        <span style={{ fontWeight: 500 }}>{lang}</span>
                        <span style={{ color: 'var(--muted)' }}>{pct}%</span>
                      </div>
                      <div style={{ height: 6, background: 'rgba(148,163,184,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                          style={{
                            height: '100%',
                            background: langColors[lang] || langColors.Other,
                            borderRadius: 3,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
