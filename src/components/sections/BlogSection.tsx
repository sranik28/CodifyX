'use client';

import { motion } from 'framer-motion';
import { posts } from '@/lib/data';
import Link from 'next/link';

export default function BlogSection() {
    return (
        <section className="py-24 px-6 relative overflow-hidden bg-brand-dark">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Latest <span className="text-gradient">Insights</span>
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Explore our thoughts on the future of technology, AI, and digital transformation.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors flex flex-col"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center justify-between text-sm text-white/40 mb-3">
                                    <span className="text-brand-primary">{post.category}</span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-white/60 mb-6 line-clamp-2">
                                    {post.excerpt}
                                </p>
                                <div className="mt-auto flex items-center justify-between">
                                    <div className="text-sm text-white/40">
                                        {post.date}
                                    </div>
                                    <Link
                                        href={`/blog/${encodeURIComponent(post.title)}`}
                                        className="text-brand-primary hover:text-white transition-colors text-sm font-semibold flex items-center gap-1 group/btn"
                                    >
                                        Read More
                                        <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
