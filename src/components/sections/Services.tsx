'use client';

import { Brain, Cpu, Globe, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Brain className="w-8 h-8 text-brand-primary" />,
        title: "Autonomous Agents",
        description: "Deploy intelligent agents that handle complex workflows, customer service, and data analysis autonomously."
    },
    {
        icon: <Cpu className="w-8 h-8 text-brand-secondary" />,
        title: "AI Automation",
        description: "Streamline operations with custom AI pipelines that reduce manual effort and error margins."
    },
    {
        icon: <Globe className="w-8 h-8 text-cyan-400" />,
        title: "System Integration",
        description: "Seamlessly connect AI capabilities with your existing ERP, CRM, and cloud infrastructure."
    },
    {
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        title: "Real-time Processing",
        description: "Handle massive data streams with low-latency AI inference for instant decision making."
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 relative z-10 bg-brand-dark">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Intelligence at Scale</h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Our comprehensive suite of AI solutions designed to transform your business infrastructure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-primary/50 transition-all duration-300"
                        >
                            <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
