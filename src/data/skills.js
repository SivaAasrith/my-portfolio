import {
  SiPython, SiMysql,
  SiReact, SiHtml5, SiCss,
  SiSpringboot,
  SiDocker, SiGithub, SiPostman,
  SiVscodium, SiIntellijidea,
} from 'react-icons/si';
import { FaAws, FaDatabase, FaJava } from 'react-icons/fa';
import { VscTerminalBash } from 'react-icons/vsc';
import { FiTool } from 'react-icons/fi';

const skills = [
  {
    category: 'Programming Languages',
    items: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#F89820' },
      { name: 'SQL', icon: FaDatabase, color: '#336791' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'GitHub', icon: SiGithub, color: '#E2E8F0' },
      { name: 'CI/CD', icon: VscTerminalBash, color: '#06B6D4' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'VS Code', icon: SiVscodium, color: '#007ACC' },
      { name: 'IntelliJ', icon: SiIntellijidea, color: '#FE315D' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Maven', icon: FiTool, color: '#C71A36' },
    ],
  },
];

export default skills;
