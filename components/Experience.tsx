
import React from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="max-w-4xl mx-auto px-4">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700"></div>

          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={index}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-10 h-10 bg-slate-50 dark:bg-slate-900 border-2 border-sky-500 rounded-full flex items-center justify-center z-10">
                  <FaBriefcase className="text-sky-500 w-4 h-4" />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-[45%] ml-12 md:ml-0 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700/50 hover:border-sky-500/30 transition-colors duration-300`}>
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={exp.logo} 
                      alt={`${exp.company} logo`} 
                      className="w-12 h-12 rounded-lg object-cover shadow-sm bg-slate-50"
                    />
                    <div>
                      <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">{exp.duration}</span>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 leading-tight">{exp.role}</h3>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{exp.company}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className="text-sky-500 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-current"></span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Spacer for MD screens to handle the flex-row-reverse layout cleanly */}
                <div className="hidden md:block md:w-[45%]"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
