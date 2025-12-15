'use client';

import { motion } from 'framer-motion';
import Scene from '@/components/3d/Scene';
import NeuralNetwork from '@/components/3d/NeuralNetwork'; // Placeholder we will create next

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <Scene>
                <NeuralNetwork />
            </Scene>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-brand-primary text-sm font-medium tracking-wide mb-6 backdrop-blur-sm">
                        NEXT-GEN AI INTELLIGENCE
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
                        Building the <br className="hidden md:block" />
                        <span className="text-gradient">Intelligent Future</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Empowering enterprises with autonomous agents, seamless integrations, and scalable AI infrastructure.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <button className="px-8 py-4 bg-brand-primary text-white text-lg font-medium rounded-full hover:bg-brand-secondary transition-all transform hover:scale-105 shadow-lg shadow-brand-primary/25">
                            Start Building
                        </button>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 text-white text-lg font-medium rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm">
                            Explore Solutions
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50 pointer-events-none" />
        </section>
    );
}
