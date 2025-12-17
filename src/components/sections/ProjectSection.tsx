'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';
import Link from 'next/link';

const projects = [
    {
        title: 'FinTech Analytics Platform',
        category: 'Data Visualization',
        description: 'Real-time financial data visualization dashboard for enterprise clients.',
        stats: ['500% Efficiency', '2M+ Transactions'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600'
    },
    {
        title: 'Healthcare AI Assistant',
        category: 'Machine Learning',
        description: 'Diagnostic support system powered by advanced computer vision models.',
        stats: ['99.9% Accuracy', '24/7 Availability'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800&h=600'
    },
    {
        title: 'Smart Logistics Network',
        category: 'IoT & Cloud',
        description: 'Decentralized fleet management system with predictive maintenance.',
        stats: ['30% Cost Reduction', 'Global Coverage'],
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800&h=600'
    }
];

export default function ProjectSection() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section className="py-24 px-6 bg-black/50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <span className="text-brand-primary text-sm font-medium tracking-wide mb-2 block">OUR WORK</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                </motion.div>

                <div className="space-y-24">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
                        >
                            <div className="lg:w-1/2 w-full">
                                <div className="rounded-2xl overflow-hidden border border-white/10 relative group">
                                    <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>
                            <div className="lg:w-1/2 w-full space-y-6">
                                <span className="text-brand-primary font-medium">{project.category}</span>
                                <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                                <p className="text-white/60 text-lg leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex gap-8 border-t border-white/10 pt-6">
                                    {project.stats.map((stat, i) => (
                                        <div key={i}>
                                            <span className="block text-white font-bold text-lg">{stat.split(' ')[0]}</span>
                                            <span className="text-sm text-white/40">{stat.split(' ').slice(1).join(' ')}</span>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setSelectedProject(project)}
                                    className="text-white hover:text-brand-primary transition-colors flex items-center gap-2 group"
                                >
                                    View Case Study
                                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-[#0A0A0A] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
                            >
                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors z-10"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Modal Content */}
                                <div className="relative h-64 md:h-80 w-full">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
                                    <img
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-6 left-6 md:left-10 z-20">
                                        <span className="text-brand-primary font-medium mb-2 block">{selectedProject.category}</span>
                                        <h2 className="text-3xl md:text-5xl font-bold text-white">{selectedProject.title}</h2>
                                    </div>
                                </div>

                                <div className="p-6 md:p-10 space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                                        <div className="space-y-6">
                                            <h3 className="text-xl font-bold text-white">Project Overview</h3>
                                            <p className="text-white/60 leading-relaxed">
                                                {selectedProject.description}
                                                <br /><br />
                                                This comprehensive case study details our approach, the technologies used, and the measurable impact we delivered. Our team worked closely with stakeholders to ensure every requirement was met with precision.
                                            </p>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
                                                <h3 className="text-lg font-bold text-white">Key Outcomes</h3>
                                                <ul className="space-y-3">
                                                    {selectedProject.stats.map((stat, i) => (
                                                        <li key={i} className="flex items-center gap-3 text-white/80">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                                                            {stat}
                                                        </li>
                                                    ))}
                                                    <li className="flex items-center gap-3 text-white/80">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                                                        Scalable Architecture
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-white/10">
                                        <a
                                            href="#"
                                            className="flex-1 px-8 py-4 rounded-xl bg-white text-black font-bold text-center hover:bg-gray-200 transition-colors"
                                        >
                                            View Live Project
                                        </a>
                                        <Link
                                            href={`/?project=${encodeURIComponent(selectedProject.title)}#contact`}
                                            onClick={() => setSelectedProject(null)}
                                            className="flex-1 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-center hover:opacity-90 transition-opacity"
                                        >
                                            Book Consultation
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
}
