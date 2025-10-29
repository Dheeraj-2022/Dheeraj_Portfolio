
import React from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaExternalLinkAlt, FaChartBar } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProjectCard: React.FC<{ project: typeof portfolioData.projects[0] }> = ({ project }) => {
  return (
    <motion.div 
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden group"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">{project.title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm">{project.description}</p>
        
        <div className="mb-4">
          {project.metrics.map((metric, i) => (
            <div key={i} className="flex items-center text-sm text-sky-600 dark:text-sky-400 mb-1">
              <FaChartBar className="mr-2 flex-shrink-0" />
              <span>{metric}</span>
            </div>
          ))}
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.map(tech => (
            <span key={tech} className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium px-2.5 py-1 rounded-full">{tech}</span>
          ))}
        </div>

        <div className="flex justify-end space-x-4">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaGithub size={24} /></a>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaExternalLinkAlt size={24} /></a>}
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
