'use client';

import { motion } from 'framer-motion';
import {
    TrendingUp,
    Activity,
    ShoppingBag,
    Factory,
    ShieldAlert,
    Landmark
} from 'lucide-react';

const useCases = [
    {
        title: 'Finance',
        icon: <Landmark className="w-8 h-8 text-brand-primary" />,
        description: 'Automated fraud detection, algorithmic trading strategies, and personalized financial planning powered by AI.',
        gradient: 'from-brand-primary/20 to-transparent'
    },
    {
        title: 'Healthcare',
        icon: <Activity className="w-8 h-8 text-red-400" />,
        description: 'Predictive patient analytics, AI-assisted diagnostics, and streamlined hospital resource management.',
        gradient: 'from-red-400/20 to-transparent'
    },
    {
        title: 'Retail',
        icon: <ShoppingBag className="w-8 h-8 text-orange-400" />,
        description: 'Smart inventory forecasting, personalized shopping experiences, and dynamic pricing optimization.',
        gradient: 'from-orange-400/20 to-transparent'
    },
    {
        title: 'Manufacturing',
        icon: <Factory className="w-8 h-8 text-blue-400" />,
        description: 'Predictive maintenance for machinery, automated quality control, and supply chain optimization.',
        gradient: 'from-blue-400/20 to-transparent'
    },
    {
        title: 'Cybersecurity',
        icon: <ShieldAlert className="w-8 h-8 text-green-400" />,
        description: 'Real-time threat detection, automated incident response, and adaptive security architectures.',
        gradient: 'from-green-400/20 to-transparent'
    },
    {
        title: 'Marketing',
        icon: <TrendingUp className="w-8 h-8 text-purple-400" />,
        description: 'Hyper-personalized ad targeting, sentiment analysis, and automated content generation.',
        gradient: 'from-purple-400/20 to-transparent'
    }
];

export default function UseCasesSection() {
    return (
        <section id="use-cases" className="py-24 px-6 bg-brand-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-brand-primary text-sm font-medium tracking-wide mb-2 block">INDUSTRIES</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Real-World <span className="text-gradient">Applications</span>
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Discover how our AI solutions drive value and innovation across diverse sectors.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {useCases.map((useCase, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-colors"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${useCase.gradient} blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div className="mb-6 p-4 rounded-xl bg-white/5 w-fit border border-white/10 group-hover:scale-110 transition-transform duration-300">
                                    {useCase.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-primary transition-colors">
                                    {useCase.title}
                                </h3>
                                <p className="text-white/60 leading-relaxed">
                                    {useCase.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
