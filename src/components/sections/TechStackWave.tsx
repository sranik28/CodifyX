'use client';

import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import TechIcons from '../3d/TechIcons';

export default function TechStackWave() {
    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Powered by <span className="text-gradient">Modern Tech</span>
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        We leverage the most advanced frameworks and tools to build scalable, resilient, and future-proof solutions.
                    </p>
                </motion.div>
            </div>

            <div className="h-[400px] w-full relative">
                {/* Gradient Masks for edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />

                <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                    <ambientLight intensity={1} />
                    <TechIcons count={10} width={30} />
                </Canvas>
            </div>
        </section>
    );
}
