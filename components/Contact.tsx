
import React, { useState } from 'react';
import Section from './Section';
import { portfolioData } from '../data/portfolioData';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission (e.g., send to an API endpoint)
        alert('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <Section id="contact" title="Get In Touch">
            <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <p className="text-lg text-slate-600 dark:text-slate-300">
                        I'm currently open to new opportunities and collaborations. Feel free to reach out if you have a project in mind, want to discuss technology, or just want to say hi!
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <FaMapMarkerAlt className="w-6 h-6 mr-4 text-sky-500" />
                            <span>{portfolioData.location}</span>
                        </div>
                        <div className="flex items-center">
                            <FaEnvelope className="w-6 h-6 mr-4 text-sky-500" />
                            <a href={`mailto:${portfolioData.contact.email}`} className="hover:text-sky-500">{portfolioData.contact.email}</a>
                        </div>
                        <div className="flex items-center">
                            <FaPhone className="w-6 h-6 mr-4 text-sky-500" />
                            <a href={`tel:${portfolioData.contact.phone}`} className="hover:text-sky-500">{portfolioData.contact.phone}</a>
                        </div>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1">Your Name</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">Your Email</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                        <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-sky-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-600 transition-colors shadow-lg">Send Message</button>
                </form>
            </div>
        </Section>
    );
};

export default Contact;
