
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 py-8">
      <div className="container mx-auto text-center text-slate-500 dark:text-slate-400">
        <div className="flex justify-center space-x-6 mb-4">
            <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaGithub size={24} /></a>
            <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaLinkedin size={24} /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
