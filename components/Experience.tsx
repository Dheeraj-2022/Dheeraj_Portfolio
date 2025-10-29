
import React from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
        {portfolioData.experience.map((exp, index) => (
          <motion.div
            key={index}
            className="relative mb-12"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-8 h-8 bg-sky-500 rounded-full border-4 border-slate-50 dark:border-slate-900 flex items-center justify-center">
              <FaBriefcase className="text-white w-4 h-4" />
            </div>
            <div className={`w-[calc(50%-2rem)] p-6 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-md ${index % 2 === 0 ? 'float-left text-right' : 'float-right text-left'}`}>
              <p className="text-sm text-slate-500 dark:text-slate-400">{exp.duration}</p>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{exp.role}</h3>
              <p className="text-md font-semibold text-sky-600 dark:text-sky-400 mb-3">{exp.company}</p>
              <ul className={`list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                {exp.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
        <div className="clear-both"></div>
      </div>
    </Section>
  );
};

export default Experience;
