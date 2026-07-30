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
  roles: ['Frontend Developer', 'React Developer', 'UI Developer', 'Freelancer'],
  location: 'Mathura, India',
  email: 'vaibhav9997258362@gmail.com',
  phone: '+91 8384848018',
  github: 'https://github.com/WHITEDEVILdn',
  linkedin: 'https://www.linkedin.com/in/vaibhav-sharma83/',
  resumeUrl: '#',
  availability: 'Available for freelance & full-time roles',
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
  { label: 'GitHub', href: PROFILE.github, icon: FiGithub },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: FiLinkedin },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: FiMail },
  { label: 'Phone', href: `tel:${PROFILE.phone}`, icon: FiPhone },
]

export const QUICK_FACTS = [
  { label: 'Based in', value: 'Mathura, India' },
  { label: 'Focus', value: 'React & Interfaces' },
  { label: 'Education', value: 'B.Tech CS & IT, 2022–2026' },
  { label: 'Status', value: 'Open to work' },
]

export const EDUCATION = [
  {
    year: '2022 — 2026',
    title: 'B.Tech, Computer Science & IT',
    place: 'KIET Group of Institutions, Ghaziabad',
    detail: 'Coursework spanning data structures, web engineering, and applied UI systems.',
  },
]

export const EXPERIENCE = [
  {
    year: '06/2025 — 08/2025',
    title: 'Front-End Development Intern',
    place: 'QHR Solutions Pvt. Ltd.',
    detail:
      'Developed responsive UI components using HTML, CSS, JavaScript, and React while collaborating with the frontend team to deliver production-ready features and improve user experience.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
]

export const SKILLS = [
  { name: 'React', icon: SiReact, color: '#61DAFB', level: 40 },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 70 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', level: 40 },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26', level: 85 },
  { name: 'CSS3', icon: SiCss, color: '#1572B6', level: 85 },
  { name: 'Framer Motion', icon: SiFramer, color: '#8B5CF6', level: 55 },
  { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', level: 80 },
]

export const PROJECTS = [
  {
    id: 'smart-gloves',
    title: 'Smart Gloves for Disabled People',
    tagline: 'Smart IoT Communication Glove',
    description:
      'Designed to help speech- and hearing-impaired users communicate more naturally through real-time gesture recognition, improving accessibility with an affordable wearable solution.',
    tech: ['Arduino', 'Flex Sensors', 'IoT', 'Bluetooth','Embedded Systems'],
    featured: true,
    year: '2025',
    image: smartGlovesImg,
    links: { live: '#', github: '#' },
  },
  {
    id: 'aimsr',
    title: 'Asteria Institute of Medical Sciences & Research',
    tagline: 'University + hospital web platform',
    description:
      'A flagship, full-scale website for a fictional medical university merged with a teaching hospital — covering colleges, research labs, hospital departments, admissions and campus life, built as a premium freelance showcase piece.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS'],
    featured: true,
    year: '2026',
    image: aimsrImg,
    links: {
      live: 'https://asteria-medical-university.vercel.app',
      github: 'https://github.com/WHITEDEVILdn/asteria-medical-university',
    },
  },
  {
    id: 'drivesphere',
    title: 'DriveSphere Automotive Platform',
    tagline: 'Automotive showcase & configurator',
    description:
      'A cinematic automotive brand platform with a vehicle configurator, model comparison views, and a scroll-driven showroom experience built to feel like a premium OEM microsite.',
    tech: ['React', 'GSAP', 'Tailwind CSS'],
    featured: true,
    year: '2025',
    image: driveSphereImg,
    links: { live: 'https://drivesphere-x.vercel.app', github: '#' },
  },
]

export const CERTIFICATIONS = [
  {
    title: 'React.js — Advanced Concepts',
    issuer: 'Self-directed / Project-based',
    year: '2025',
  },
  {
    title: 'Front-End Development Internship',
    issuer: 'QHR Solutions Pvt. Ltd.',
    year: '2025',
  },
  {
    title: 'B.Tech, Computer Science & IT',
    issuer: 'KIET Group of Institutions',
    year: '2022 — 2026',
  },
]
