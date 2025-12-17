'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';

function ContactContent() {
    const searchParams = useSearchParams();
    const [message, setMessage] = useState('');

    useEffect(() => {
        const project = searchParams.get('project');
        if (project) {
            setMessage(`I'm interested in the ${project} project and would like to schedule a consultation.`);
        }
    }, [searchParams]);
    return (
        <section id="contact" className="py-24 px-6 bg-brand-dark relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-brand-primary font-bold tracking-wider mb-4 block">GET IN TOUCH</span>
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            Let's Build the <br />
                            <span className="text-gradient">Impossible.</span>
                        </h2>
                        <p className="text-white/60 text-lg mb-12 max-w-md leading-relaxed">
                            Ready to transform your vision into reality? Our team of experts is standing by to engineer your future.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Chat to us</h4>
                                    <p className="text-white/40 mb-1">Our friendly team is here to help.</p>
                                    <a href="mailto:hello@aura.ai" className="text-brand-primary hover:underline">hello@aura.ai</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Visit us</h4>
                                    <p className="text-white/40 mb-1">Come say hello at our office HQ.</p>
                                    <p className="text-white/60">100 Smith Street, Collingwood VIC 3066 AU</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Call us</h4>
                                    <p className="text-white/40 mb-1">Mon-Fri from 8am to 5pm.</p>
                                    <p className="text-white/60">+1 (555) 000-0000</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Warning/Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl blur-lg opacity-20" />
                        <div className="relative bg-black/40 border border-white/10 backdrop-blur-xl p-8 md:p-10 rounded-2xl shadow-2xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName" className="text-white/80">First Name</Label>
                                        <Input id="firstName" placeholder="John" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-brand-primary/50 focus:ring-brand-primary/20 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName" className="text-white/80">Last Name</Label>
                                        <Input id="lastName" placeholder="Doe" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-brand-primary/50 focus:ring-brand-primary/20 transition-all" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-white/80">Email</Label>
                                    <Input id="email" type="email" placeholder="john@company.com" className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-brand-primary/50 focus:ring-brand-primary/20 transition-all" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message" className="text-white/80">Message</Label>
                                    <Textarea
                                        id="message"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Tell us about your project goals..."
                                        className="min-h-[150px] bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-brand-primary/50 focus:ring-brand-primary/20 transition-all resize-none"
                                    />
                                </div>

                                <Button className="w-full h-14 bg-gradient-to-r from-brand-primary to-brand-secondary hover:opacity-90 text-white font-bold text-lg rounded-xl shadow-lg shadow-brand-primary/20 transition-all group">
                                    Send Message
                                    <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default function ContactSection() {
    return (
        <Suspense fallback={null}>
            <ContactContent />
        </Suspense>
    );
}
