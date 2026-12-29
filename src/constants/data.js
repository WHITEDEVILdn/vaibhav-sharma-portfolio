import { SiLeetcode as PortfolioLeetCode, SiGithub as PortfolioGithub } from 'react-icons/si'
import { FaLinkedin as PortfolioLinkedin } from 'react-icons/fa'
import flowforgeImg from '../assets/images/project-flowforge.webp'
import knowledgehubImg from '../assets/images/project-knowledgehub.webp'
import shopsphereImg from '../assets/images/project-shopsphere.webp'
import employeeImg from '../assets/images/project-employee.webp'

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from 'react-icons/fi'
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiFramer,
  SiHtml5,
  SiCss,
} from 'react-icons/si'

import profilePhoto from '../assets/images/profile.webp'
import smartGlovesImg from '../assets/images/project-smartgloves.webp'
import aimsrImg from '../assets/images/project-aimsr.webp'
import driveSphereImg from '../assets/images/project-drivesphere.webp'

export { profilePhoto }

export const PROFILE = {
  name: 'Vaibhav Sharma',
  roles: ['Aspiring Software Engineer', 'Full-Stack Developer', 'AI Application Developer', 'Backend Developer'],
  location: 'Mathura, India',
  email: 'vaibhav9997258362@gmail.com',
  phone: '+91 8384848018',
  github: 'https://github.com/WHITEDEVILdn',
  linkedin: 'https://www.linkedin.com/in/vaibhav-sharma83/',
  leetcode: 'https://leetcode.com/u/vaibhav9997258362/',
  resumeUrl: '/resume/Vaibhav_Sharma_Resume.pdf',
  availability: 'Open to Software Engineering Opportunities',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIALS = [
  {
    label: 'GitHub',
    href: PROFILE.github,
    icon: PortfolioGithub,
    color: '#E2E8F0',
  },
  {
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: PortfolioLinkedin,
    color: '#0A66C2',
  },
  {
    label: 'LeetCode',
    href: PROFILE.leetcode,
    icon: PortfolioLeetCode,
    color: '#FFA116',
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    icon: FiMail,
    color: '#22D3EE',
  },
  {
    label: 'Phone',
    href: `tel:${PROFILE.phone}`,
    icon: FiPhone,
    color: '#22C55E',
  },
]

export const QUICK_FACTS = [
  { label: 'Based in', value: 'Mathura, India' },
  { label: 'Focus', value: 'Full-Stack & AI Applications' },
  { label: 'Education', value: 'B.Tech CS & IT, 2022 - 2026' },
  { label: 'Status', value: 'Open to work' },
]

export const EDUCATION = [
  {
    year: '2022 - 2026',
    title: 'B.Tech, Computer Science & IT',
    place: 'KIET Group of Institutions, Ghaziabad',
    detail: 'Coursework spanning data structures, web engineering, and applied UI systems.',
  },
]

export const EXPERIENCE = [
  {
    year: '20 June 2025 - 20 August 2025',
    title: 'Frontend Development Intern',
    place: 'QHR Solutions Pvt. Ltd.',
    detail:
      'Completed a two-month frontend development internship focused on Responsive Website Design using HTML, CSS and JavaScript. Applied responsive web design principles and frontend development techniques to practical website development.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
]

export const SKILLS = [
  {
    name: 'Programming Languages',
    items: ['Java', 'Python', 'TypeScript', 'JavaScript'],
  },
  {
    name: 'Frontend Development',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    name: 'Backend & Database',
    items: ['Spring Boot', 'REST APIs', 'MySQL', 'Hibernate', 'JPA'],
  },
  {
    name: 'AI & Engineering Tools',
    items: ['RAG', 'Generative AI', 'Git', 'GitHub', 'Maven', 'Vite'],
  },
]

export const PROJECTS = [
  {
    id: 'flowforge',
    image: flowforgeImg,
    title: 'FlowForge AI',
    tagline: 'AI-Powered Workflow Automation',
    category: 'AI',
    year: '2026',
    featured: true,
    description:
      'An AI-powered visual workflow automation platform featuring graph-based workflow design, execution management, webhook automation and execution history.',
    tech: [
      'TypeScript',
      'Graph Algorithms',
      'AI Integration',
      'Workflow Automation',
    ],
    links: {
      github: 'https://github.com/WHITEDEVILdn/FlowForge-AI',
      live: 'https://flowforge-ai-a14x.onrender.com/',
    },
  },
  {
    id: 'knowledgehub',
    image: knowledgehubImg,
    title: 'KnowledgeHub AI',
    tagline: 'RAG-Powered Document Intelligence',
    category: 'AI',
    year: '2026',
    featured: true,
    description:
      'An intelligent document assistant using retrieval-augmented generation to process PDF documents, retrieve relevant passages and generate context-aware answers with source citations.',
    tech: [
      'Python',
      'RAG',
      'Generative AI',
      'Document Processing',
    ],
    links: {
      github: 'https://github.com/WHITEDEVILdn/KnowledgeHub-AI',
      live: 'https://knowledgehub-ai-ten.vercel.app/',
    },
  },
  {
    id: 'shopsphere',
    image: shopsphereImg,
    title: 'ShopSphere',
    tagline: 'Full-Stack E-Commerce Platform',
    category: 'Full-stack',
    year: '2026',
    featured: true,
    description:
      'A full-stack e-commerce application featuring product discovery, shopping cart, checkout, order management and inventory control backed by REST APIs and a relational database.',
    tech: [
      'Java 17',
      'Spring Boot',
      'MySQL',
      'REST APIs',
      'Hibernate',
    ],
    links: {
      github: 'https://github.com/WHITEDEVILdn/ShopSphere',
      live: 'https://shopsphere-khaki-xi.vercel.app/',
      liveLabel: 'Frontend demo',
    },
  },
  {
    id: 'smart-gloves',
    image: smartGlovesImg,
    title: 'Smart Glove',
    tagline: 'Assistive Communication System',
    category: 'IoT',
    year: '2025',
    featured: true,
    majorProject: true,
    description:
      'College major project focused on accessible communication through an IoT-enabled wearable glove. The system uses flex sensors and gesture recognition to translate hand gestures into text and speech.',
    tech: [
      'Arduino',
      'Flex Sensors',
      'IoT',
      'Bluetooth',
      'Embedded Systems',
    ],
    links: {
      live: '#',
      github: 'https://github.com/WHITEDEVILdn/Smart-Glove-IoT',
    },
  },
  {
    id: 'employee',
    image: employeeImg,
    title: 'Employee Data Analysis',
    tagline: 'Interactive HR Analytics Dashboard',
    category: 'Analytics',
    year: '2026',
    featured: false,
    description:
      'An interactive workforce analytics dashboard featuring employee management, KPI visualization, departmental analysis, attrition insights, filtering and CSV export using fictional employee data.',
    tech: [
      'JavaScript',
      'HTML',
      'CSS',
      'Data Visualization',
    ],
    links: {
      github: 'https://github.com/WHITEDEVILdn/employee-data-analysis',
      live: 'https://employee-data-analysis-f622.vercel.app/',
    },
  },
  {
    id: 'aimsr',
    image: aimsrImg,
    title: 'Asteria Institute of Medical Sciences & Research',
    tagline: 'University & Hospital Web Platform',
    category: 'Frontend',
    year: '2026',
    featured: false,
    description:
      'A responsive website for a fictional medical university and teaching hospital, showcasing academic programs, research facilities, hospital departments, admissions and campus life.',
    tech: [
      'React',
      'Framer Motion',
      'Tailwind CSS',
    ],
    links: {
      live: 'https://aimsr-university-website.vercel.app',
      github: 'https://github.com/WHITEDEVILdn/asteria-medical-university',
    },
  },
  {
    id: 'drivesphere',
    image: driveSphereImg,
    title: 'DriveSphere Automotive Platform',
    tagline: 'Automotive Showcase & Configurator',
    category: 'Frontend',
    year: '2025',
    featured: false,
    description:
      'An interactive automotive showcase featuring vehicle exploration, model comparisons and animated showroom experiences with a modern responsive interface.',
    tech: [
      'React',
      'GSAP',
      'Tailwind CSS',
    ],
    links: {
      live: 'https://drivesphere-x.vercel.app',
      github: 'https://github.com/WHITEDEVILdn/drivesphere-x',
    },
  },
]

export const CERTIFICATIONS = [
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: 'March 2026',
  },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & Python Institute',
    year: 'June 2025',
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    year: 'November 2024',
  },
  {
    title: 'Cybersecurity Foundation',
    issuer: 'Palo Alto Networks Cybersecurity Academy',
    year: 'August 2024',
  },
  {
    title: 'DevOps Foundations: CI/CD',
    issuer: 'LinkedIn Learning',
    year: 'May 2025',
  },
]











