'use client';

import Link from 'next/link';
export default function CallToAction() {
    return (
        <section className="py-32 relative z-10 bg-brand-dark overflow-hidden">
            <div className="absolute inset-0 bg-brand-primary/5">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark" />
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
                    Ready to Engineer <br />
                    <span className="text-gradient">The Future?</span>
                </h2>
                <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                    Join the leading enterprises transforming their operations with Aura's autonomous intelligence systems.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark text-lg font-bold rounded-full hover:bg-gray-200 transition-colors inline-block text-center">
                        Schedule Demo
                    </Link>
                    <Link href="#contact" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-bold rounded-full hover:bg-white/5 transition-colors inline-block text-center">
                        Contact Sales
                    </Link>
                </div>
            </div>
        </section>
    );
}

