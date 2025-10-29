
import React from 'react';
import Section from './Section';
import { FaScaleBalanced, FaBolt, FaUsers } from 'react-icons/fa6';

const achievements = [
    { icon: FaScaleBalanced, value: '35%', text: 'System Scalability Improvement' },
    { icon: FaBolt, value: '40%', text: 'Model Inference Acceleration' },
    { icon: FaUsers, value: '25%', text: 'Reduction in Manual Testing' },
];

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3 text-lg text-slate-600 dark:text-slate-300 space-y-4 text-left">
          <p>
            I am a results-driven Software Engineer with a strong foundation in AI/ML and full-stack development. My passion lies in architecting and building intelligent systems that are not only performant but also highly scalable and user-friendly. 
          </p>
          <p>
            With hands-on experience in cloud-native technologies, DevOps practices, and a wide array of programming languages and frameworks, I excel at bridging the gap between cutting-edge AI research and practical, real-world applications. Currently, I am applying my skills at Siemens to develop next-generation AI-powered solutions.
          </p>
        </div>
        <div className="md:col-span-2 space-y-6">
            {achievements.map((item, index) => (
                <div key={index} className="flex items-center p-4 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-sm">
                    <div className="p-3 bg-sky-100 dark:bg-sky-900/50 rounded-full mr-4">
                        <item.icon className="w-8 h-8 text-sky-500 dark:text-sky-400" />
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{item.value}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.text}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
