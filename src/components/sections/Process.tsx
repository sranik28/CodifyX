'use client';

import { motion } from 'framer-motion';

const steps = [
    {
        number: "01",
        title: "Discovery & Strategy",
        description: "We analyze your data infrastructure and identify high-impact opportunities for AI integration."
    },
    {
        number: "02",
        title: "Model Development",
        description: "Our engineers train and fine-tune custom models tailored to your specific business domain."
    },
    {
        number: "03",
        title: "Integration & Deployment",
        description: "Seamlessly deploy AI agents into your existing ecosystem with minimal disruption."
    },
    {
        number: "04",
        title: "Continuous Optimization",
        description: "Self-improving systems that learn from new data and adapt to changing conditions."
    }
];

export default function Process() {
    return (
        <section id="how-it-works" className="py-24 relative z-10 bg-brand-dark overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-primary/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative">
                <div className="mb-16">
                    <span className="text-brand-primary font-medium tracking-wide text-sm">THE PROCESS</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-3">From Data to Decision</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="relative p-6 border-l border-white/10 hover:border-brand-primary transition-colors pl-8"
                        >
                            <div className="text-5xl font-bold text-white/5 mb-4">{step.number}</div>
                            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
