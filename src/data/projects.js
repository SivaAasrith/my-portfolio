// ─── Projects Data ──────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: 'HireNeuron',
    subtitle: 'AI-Powered Job Matching Platform',
    description:
      'An intelligent recruitment platform that leverages AI to match candidates with job postings based on skills and experience. Features an end-to-end hiring pipeline from resume upload to candidate ranking.',
    features: [
      'AI-based candidate ranking & skill gap analysis',
      'Resume upload & parsing engine',
      'Job posting management for recruiters',
      'Smart skill suggestions for candidates',
      'Secure JWT-based authentication',
    ],
    tech: ['React', 'Spring Boot', 'MySQL', 'Java', 'REST API'],
    color: '#3B82F6',
    gradient: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
    icon: '🧠',
    github: 'https://github.com/SivaAasrith',
    live: null,
    featured: true,
  },
  {
    id: 2,
    title: 'Gaming Portal',
    subtitle: 'Responsive Multi-Game Hub',
    description:
      'A fully responsive gaming portal built with React, showcasing multiple games with a clean and modern UI. Designed for smooth user experience across all screen sizes.',
    features: [
      'Multiple games in one platform',
      'Clean & modern responsive UI',
      'Smooth animations & transitions',
      'Cross-device compatibility',
      'Fast-loading game modules',
    ],
    tech: ['React', 'HTML', 'CSS', 'JavaScript'],
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, #06B6D4, #38BDF8)',
    icon: '🎮',
    github: 'https://github.com/SivaAasrith',
    live: null,
    featured: true,
  },
];

export default projects;
