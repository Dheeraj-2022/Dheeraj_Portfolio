
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-20">
      <div className="text-center">
        <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-40 h-40 md:w-48 md:h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-slate-200 dark:border-slate-700 shadow-lg"
        >
            <img src="https://picsum.photos/seed/dheeraj/400/400" alt={portfolioData.name} className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold mb-2"
        >
          {portfolioData.name}
        </motion.h1>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-xl md:text-2xl font-semibold text-sky-600 dark:text-sky-400 mb-4 h-8"
        >
          <TypeAnimation
            sequence={[
              'AI Engineer', 1500,
              'Full-Stack Developer', 1500,
              'Data Scientist', 1500
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mb-8"
        >
          I build intelligent, scalable, and user-centric applications, transforming complex problems into elegant solutions. Currently innovating at Siemens.
        </motion.p>
        
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex justify-center items-center space-x-6 mb-8"
        >
          <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaGithub size={28} /></a>
          <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaLinkedin size={28} /></a>
          <a href={`mailto:${portfolioData.contact.email}`} className="text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"><FaEnvelope size={28} /></a>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex justify-center space-x-4"
        >
          <a href="#contact" className="bg-sky-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-600 transition-transform hover:scale-105 shadow-lg">Contact Me</a>
          <a href="#projects" className="bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100 px-6 py-3 rounded-lg font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-transform hover:scale-105 shadow-lg">View Projects</a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
