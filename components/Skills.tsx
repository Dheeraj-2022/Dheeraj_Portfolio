
import React from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';

const skillCategories = [
  'Programming', 'Frameworks', 'AI/ML', 'Cloud & DevOps', 'Database', 'Data Science'
];

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category}>
            <h3 className="text-xl font-semibold mb-6 text-center text-slate-700 dark:text-slate-300">{category}</h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {portfolioData.skills
                .filter(skill => skill.category === category)
                .map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="group relative flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full transition-all duration-300 group-hover:bg-sky-100 dark:group-hover:bg-sky-900/50 group-hover:scale-110 shadow-sm">
                      <skill.icon className="w-10 h-10 md:w-12 md:h-12 text-slate-600 dark:text-slate-300 group-hover:text-sky-500 dark:group-hover:text-sky-400" />
                    </div>
                    <span className="absolute -bottom-7 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-700 dark:bg-slate-200 text-white dark:text-black px-2 py-1 rounded-md">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
