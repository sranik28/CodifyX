'use client';

import {
    Brain,
    Database,
    ShieldCheck,
    Cloud,
    Code,
    Settings,
    BarChart,
    Users,
    ShoppingCart,
    Store,
    LayoutTemplate
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import NeuralNetwork from '../3d/NeuralNetwork'; // Adjust import path as needed

const services = [
    {
        icon: <BarChart className="w-6 h-6 text-brand-primary" />,
        title: "Data Analytics and Business Intelligence",
        description: "Consultants help businesses make sense of their data by designing and implementing analytics solutions, visualizing data, and providing insights to support decision-making."
    },
    {
        icon: <Database className="w-6 h-6 text-cyan-400" />,
        title: "IT Infrastructure Planning and Implementation",
        description: "This involves helping businesses design, set up, and manage their IT infrastructure, including networks, servers, storage, and security systems."
    },
    {
        icon: <Brain className="w-6 h-6 text-purple-400" />,
        title: "IT Strategy and Planning",
        description: "Consultants work with businesses to align their IT initiatives with their overall business goals, develop IT roadmaps, and prioritize technology investments."
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-red-400" />,
        title: "Cybersecurity Consulting",
        description: "With the increasing threat of cyberattacks, consultants help businesses assess their security risks, develop strategies to protect against breaches, and implement security measures."
    },
    {
        icon: <Settings className="w-6 h-6 text-orange-400" />,
        title: "IT Project Management",
        description: "Consultants meticulously oversee IT projects from their initial conception to final completion, ensuring they are delivered punctually and within allocated budgets."
    },
    {
        icon: <Cloud className="w-6 h-6 text-sky-400" />,
        title: "Cloud Computing Consulting",
        description: "Consultants assist businesses in migrating to cloud platforms like AWS, Azure, or Google Cloud, optimizing their cloud environments, and ensuring security."
    },
    {
        icon: <Users className="w-6 h-6 text-pink-400" />,
        title: "Training and Support",
        description: "Consultants provide training to employees on new technologies or systems and offer ongoing support to troubleshoot issues and optimize performance."
    },
    {
        icon: <Code className="w-6 h-6 text-green-400" />,
        title: "Software Development and Integration",
        description: "IT consultants may develop custom software solutions tailored to a client's specific needs or integrate existing software systems to streamline processes."
    },
    {
        icon: <ShoppingCart className="w-6 h-6 text-yellow-400" />,
        title: "E-commerce Development",
        description: "We build robust, scalable, and secure online stores tailored to your brand, ensuring a seamless shopping experience for your customers and driving sales growth."
    },
    {
        icon: <Store className="w-6 h-6 text-indigo-400" />,
        title: "Multi-vendor Marketplaces",
        description: "Launch your own marketplace like Amazon or Etsy. We develop complex platforms supporting multiple vendors, commission structures, and unified checkouts."
    },
    {
        icon: <LayoutTemplate className="w-6 h-6 text-teal-400" />,
        title: "Custom E-commerce Templates",
        description: "Stand out with unique, high-conversion store designs. We create custom themes and templates that align perfectly with your brand identity and user experience goals."
    }
];

export default function Services() {
    return (
        <section id="services" className="py-12 lg:py-24 relative z-10 bg-brand-dark">

            {/* 3D Background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
                <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                    <NeuralNetwork count={80} radius={4} />
                    <ambientLight intensity={0.5} />
                </Canvas>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative z-10">

                {/* Left Column - Sticky Description */}
                <div className="lg:col-span-4 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center mt-0">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent mb-8 leading-tight">
                            IT Consulting services that we offer
                        </h2>

                        <p className="text-white/60 leading-relaxed mb-12 text-lg">
                            Embark on a revolutionary IT voyage with Intellectsoft. We're more than just consultants; we become your strategic allies, collaborating to elevate your software architecture and design a technology-driven roadmap.
                        </p>

                        <div className="hidden lg:block relative">
                            {/* Decorative Arrow */}
                            <svg className="w-full max-w-[300px] text-brand-primary opacity-80" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10 50 C 50 50, 50 80, 100 80 C 150 80, 150 20, 190 20" stroke="url(#gradient)" strokeWidth="4" fill="none" />
                                <path d="M180 10 L 195 20 L 180 30" stroke="url(#gradient)" strokeWidth="4" fill="none" />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                                        <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column - Timeline Spine */}
                <div className="lg:col-span-8  relative">
                    {/* Spine Line */}
                    <div className="absolute left-4 md:left-[20px] lg:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-primary/20 via-brand-primary/50 to-brand-primary/20 transform -translate-x-1/2 block" />

                    <div className="space-y-8 md:space-y-0"> {/* Adjusted gap for mobile */}
                        {services.map((service, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`relative flex flex-col md:flex-row gap-8 items-center ${!isEven ? 'md:flex-row-reverse' : ''
                                        }`}
                                >
                                    {/* Spine Dot */}
                                    <div className="absolute left-4 md:left-[20px] lg:left-1/2 top-0 md:top-1/2 w-3 h-3 bg-brand-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.5)] z-10" />

                                    {/* Content Card */}
                                    <div className={`w-full md:w-[calc(50%-40px)] group pl-12 md:pl-0`}>
                                        <motion.div
                                            whileHover={{ y: -8, scale: 1.02 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                            className="p-6  rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-primary/50 transition-colors duration-300 relative overflow-hidden backdrop-blur-sm"
                                        >
                                            {/* Hover Glow */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                            <div className="relative z-10">
                                                <div className="mb-4 p-3 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300 border border-white/10">
                                                    {service.icon}
                                                </div>
                                                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-brand-primary transition-colors">
                                                    {service.title}
                                                </h3>
                                                <p className="text-white/60 text-sm leading-relaxed">
                                                    {service.description}
                                                </p>
                                            </div>

                                            {/* Connector Line (Desktop) */}
                                            <div className={`hidden md:block absolute top-1/2 w-10 h-[1px] bg-brand-primary/30 ${isEven ? '-right-10' : '-left-10'
                                                }`} />
                                        </motion.div>
                                    </div>

                                    {/* Empty Space for alignment */}
                                    <div className="w-[calc(50%-40px)] hidden md:block" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
