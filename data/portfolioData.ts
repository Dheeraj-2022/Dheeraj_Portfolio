
import type { PortfolioData } from '../types';
// FIX: Replaced missing react-icons with suitable alternatives to resolve import errors.
import {
  FaPython, FaJava, FaJs, FaReact, FaAngular, FaDocker, FaAws, FaGitAlt, FaBrain, FaChartLine, FaChartPie
} from 'react-icons/fa';
import { BsGraphUp } from 'react-icons/bs';
import {
  SiTypescript, SiCplusplus, SiFastapi, SiFlask, SiTensorflow, SiKeras, SiPytorch, SiScikitlearn, SiOpencv, SiKubernetes, SiMysql, SiSqlite, SiSqlalchemy, SiPandas, SiNumpy
} from 'react-icons/si';
// FIX: The icon SiMicrosoftazure was not found. Replaced with VscAzure from react-icons/vsc.
import { VscAzure } from 'react-icons/vsc';

export const portfolioData: PortfolioData = {
  name: "S Dheeraj Reddy",
  role: "Software Engineering Apprentice at Siemens",
  location: "Bangalore, India",
  contact: {
    email: "s.dheerajreddy8@gmail.com",
    phone: "784-254-3907"
  },
  socials: {
    github: "https://github.com/Dheeraj-2022",
    linkedin: "https://www.linkedin.com/in/dheerajreddy20"
  },
  skills: [
    { name: 'Python', icon: FaPython, category: 'Programming' },
    { name: 'Java', icon: FaJava, category: 'Programming' },
    { name: 'C++', icon: SiCplusplus, category: 'Programming' },
    { name: 'JavaScript', icon: FaJs, category: 'Programming' },
    { name: 'TypeScript', icon: SiTypescript, category: 'Programming' },
    { name: 'FastAPI', icon: SiFastapi, category: 'Frameworks' },
    { name: 'Flask', icon: SiFlask, category: 'Frameworks' },
    { name: 'Angular', icon: FaAngular, category: 'Frameworks' },
    { name: 'React', icon: FaReact, category: 'Frameworks' },
    { name: 'TensorFlow', icon: SiTensorflow, category: 'AI/ML' },
    { name: 'Keras', icon: SiKeras, category: 'AI/ML' },
    { name: 'PyTorch', icon: SiPytorch, category: 'AI/ML' },
    { name: 'Scikit-learn', icon: SiScikitlearn, category: 'AI/ML' },
    { name: 'OpenCV', icon: SiOpencv, category: 'AI/ML' },
    // FIX: Replaced SiNltk with FaBrain as it was not found.
    { name: 'NLTK', icon: FaBrain, category: 'AI/ML' },
    { name: 'Docker', icon: FaDocker, category: 'Cloud & DevOps' },
    { name: 'Kubernetes', icon: SiKubernetes, category: 'Cloud & DevOps' },
    { name: 'AWS', icon: FaAws, category: 'Cloud & DevOps' },
    // FIX: Replaced missing SiMicrosoftazure icon with VscAzure.
    { name: 'Azure', icon: VscAzure, category: 'Cloud & DevOps' },
    { name: 'Git', icon: FaGitAlt, category: 'Cloud & DevOps' },
    { name: 'SQL', icon: SiMysql, category: 'Database' },
    { name: 'SQLite', icon: SiSqlite, category: 'Database' },
    { name: 'SQLAlchemy', icon: SiSqlalchemy, category: 'Database' },
    { name: 'MySQL', icon: SiMysql, category: 'Database' },
    { name: 'Pandas', icon: SiPandas, category: 'Data Science' },
    { name: 'NumPy', icon: SiNumpy, category: 'Data Science' },
    // FIX: Replaced SiMatplotlib with FaChartLine as it was not found.
    { name: 'Matplotlib', icon: FaChartLine, category: 'Data Science' },
    { name: 'Seaborn', icon: BsGraphUp, category: 'Data Science' },
    // FIX: Replaced SiPowerbi with FaChartPie as it was not found.
    { name: 'Power BI', icon: FaChartPie, category: 'Data Science' },
  ],
  projects: [
    {
      title: 'Emotion-Based Song Recommendation System',
      image: 'https://picsum.photos/seed/music/800/600',
      description: 'A real-time music recommendation system that analyzes facial expressions to suggest songs matching the user\'s current mood.',
      stack: ['Angular', 'FastAPI', 'Python', 'Keras', 'Mediapipe', 'OpenCV', 'SQLAlchemy'],
      metrics: ['99% emotion detection accuracy', '100ms response time'],
      githubUrl: 'https://github.com/Dheeraj-2022'
    },
    {
      title: 'Network Bug Triage & Remediation Platform',
      image: 'https://picsum.photos/seed/network/800/600',
      description: 'An intelligent platform that uses NLP and ML to automatically identify, prioritize, and remediate network bugs, significantly reducing manual debugging efforts.',
      stack: ['RDMA', 'Kafka', 'Ansible', 'Python', 'NLP', 'ML'],
      metrics: ['95% localization accuracy', '60% reduction in manual debugging'],
      githubUrl: 'https://github.com/Dheeraj-2022'
    },
    {
      title: 'Bus Reservation System',
      image: 'https://picsum.photos/seed/bus/800/600',
      description: 'A full-stack web application for booking bus tickets, featuring user authentication, seat selection, and payment gateway integration.',
      stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      metrics: ['10+ features implemented', 'Queries under 20ms'],
      githubUrl: 'https://github.com/Dheeraj-2022'
    },
    {
      title: 'AIOps Log Sentinel: Real-Time Anomaly Detection',
      image: 'https://picsum.photos/seed/aiops/800/600',
      description: 'A high-scale observability pipeline that ingests distributed system logs, using GenAI to detect "zero-day" anomalies and security threats before they impact SLAs.',
      stack: ['Kubernetes', 'Terraform', 'Python', 'OpenTelemetry', 'Prometheus', 'GenAI'],
      metrics: ['10k+ events/sec processed', '94% reduction in MTTD'],
      githubUrl: 'https://github.com/Dheeraj-2022'
    }
  ],
  experience: [
    {
      role: 'Artificial Intelligence Researcher',
      company: 'Singularity Research',
      duration: 'Nov 2025 - Present',
      logo: 'https://picsum.photos/seed/singularity/100',
      achievements: [
        'Contribute to resolving AI/ML-related GitHub issues, fixing bugs and improving code reliability across research prototypes.',
        'Assist in evaluating model outputs and running small LLM experiments to validate fixes and behaviour.',
        'Improve RAG or embedding components by troubleshooting errors and optimizing configurations when issues arise.',
        'Support maintainers by refining prompts, documentation, and test cases linked to open research tasks.'
      ]
    },
    {
      role: 'Software Engineering Apprentice',
      company: 'Siemens',
      duration: 'Aug 2025 - Present',
      logo: 'https://picsum.photos/seed/siemens/100',
      achievements: [
        'Developing AI-driven cloud-native applications using React, FastAPI, Docker, Kubernetes, and Azure.',
        'Building a Self-Service Platform with RAG + PEFT on NVIDIA H100 GPUs.',
        'Improved system scalability by 35% and accelerated model inference by 40%.'
      ]
    },
    {
      role: 'Software Engineering Intern',
      company: 'Automation Anywhere',
      duration: 'Apr 2025 - Jul 2025',
      logo: 'https://picsum.photos/seed/aa/100',
      achievements: [
        'Developed over 20 automated test cases using JavaScript, TypeScript, and Python.',
        'Enhanced the test automation framework, reducing manual testing effort by 25%.',
        'Contributed to 2 product releases with a 98% test pass rate.'
      ]
    }
  ],
  education: [
    {
      institution: 'Indian Institute of Technology Ropar',
      degree: 'Minor in Data Science and Artificial Intelligence',
      duration: 'Aug 2024 – Aug 2025',
      gpa: 'CGPA: 8.1',
      logo: 'https://picsum.photos/seed/iit/100'
    },
    {
      institution: 'BMS Institute of Technology and Management',
      degree: 'B.E. in Information Science and Engineering',
      duration: 'Dec 2021 – May 2025',
      gpa: 'CGPA: 8.6',
      logo: 'https://picsum.photos/seed/bmsit/100'
    }
  ],
  certifications: [
    { name: 'Generative AI with LLMs', issuer: 'DeepLearning.ai & AWS', logo: 'https://picsum.photos/seed/aws/100', url: '#' },
    { name: 'TensorFlow Developer', issuer: 'DeepLearning.ai', logo: 'https://picsum.photos/seed/dlai/100', url: '#' },
    { name: 'Machine Learning with Python', issuer: 'freeCodeCamp.org', logo: 'https://picsum.photos/seed/fcc/100', url: '#' },
    { name: 'Complete Data Science Bootcamp', issuer: '365 Careers', logo: 'https://picsum.photos/seed/365/100', url: '#' }
  ],
  awards: [
    'Runner-up, Project-Based Learning competition',
    'Finalist, Hack2Skill Hackathon'
  ]
};
