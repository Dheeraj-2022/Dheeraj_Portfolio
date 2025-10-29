
import React from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { FaGraduationCap, FaCertificate, FaAward } from 'react-icons/fa';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education & Certifications">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center"><FaGraduationCap className="mr-3 text-sky-500" /> Education</h3>
          <div className="space-y-6">
            {portfolioData.education.map((edu, index) => (
              <div key={index} className="flex items-start p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <img src={edu.logo} alt={edu.institution} className="w-16 h-16 rounded-md mr-4 object-cover" />
                <div>
                  <h4 className="font-bold text-lg">{edu.institution}</h4>
                  <p className="text-slate-600 dark:text-slate-300">{edu.degree}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{edu.duration} | {edu.gpa}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center"><FaCertificate className="mr-3 text-sky-500" /> Certifications</h3>
          <div className="space-y-4">
            {portfolioData.certifications.map((cert, index) => (
              <a href={cert.url} key={index} target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <img src={cert.logo} alt={cert.issuer} className="w-12 h-12 rounded-md mr-4 object-cover" />
                <div>
                  <h4 className="font-semibold">{cert.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-6 flex items-center justify-center"><FaAward className="mr-3 text-sky-500" /> Awards</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {portfolioData.awards.map((award, index) => (
            <span key={index} className="bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 text-md font-medium px-4 py-2 rounded-full">{award}</span>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Education;
