
import type { IconType } from 'react-icons';

export interface Skill {
  name: string;
  icon: IconType;
  category: 'Programming' | 'Frameworks' | 'AI/ML' | 'Cloud & DevOps' | 'Database' | 'Data Science';
}

export interface Project {
  title: string;
  image: string;
  description: string;
  stack: string[];
  metrics: string[];
  liveUrl?: string;
  githubUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  logo: string;
  achievements: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  gpa: string;
  logo: string;
}

export interface Certification {
  name: string;
  issuer: string;
  logo: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  location: string;
  contact: {
    email: string;
    phone: string;
  };
  socials: {
    github: string;
    linkedin: string;
  };
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: EducationItem[];
  certifications: Certification[];
  awards: string[];
}
