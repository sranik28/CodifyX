'use client';

import { motion } from 'framer-motion';
import { Globe, Clock, Shield, Zap } from 'lucide-react';

const benefits = [
    {
        icon: Globe,
        title: 'Global Talent Pool',
        description: 'Access the top 1% of engineering talent from around the world, unrestricted by geography.'
    },
    {
        icon: Clock,
        title: 'Time Zone Aligned',
        description: 'Seamless collaboration with teams that work in your time zone or provide round-the-clock coverage.'
    },
    {
        icon: Zap,
        title: 'Rapid Scaling',
        description: 'Scale your team up or down in days, not months. Flexibility that matches your business velocity.'
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'Bank-grade security protocols, NDA compliance, and dedicated infrastructure for your remote team.'
    }
];

export default function BenefitsSection() {
    return (
        <section className="py-24 px-6 relative">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-brand-secondary/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Why a <span className="text-gradient">Remote IT Team?</span>
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Unlock efficiency, innovation, and growth with a dedicated remote engineering force.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-lg bg-brand-primary/20 flex items-center justify-center text-brand-primary mb-6">
                                <benefit.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                            <p className="text-white/60 leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
