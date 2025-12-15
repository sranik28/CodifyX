'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter">
                    AURA<span className="text-brand-primary">.ai</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <NavLink href="#services">Services</NavLink>
                    <NavLink href="#how-it-works">How It Works</NavLink>
                    <NavLink href="#use-cases">Use Cases</NavLink>
                    <button className="px-6 py-2 bg-white text-brand-dark font-medium rounded-full hover:bg-brand-primary hover:text-white transition-colors">
                        Get Started
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 right-0 bg-brand-dark/95 backdrop-blur-lg border-b border-white/10 p-6 flex flex-col space-y-4">
                    <NavLink href="#services" onClick={() => setMobileMenuOpen(false)}>Services</NavLink>
                    <NavLink href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</NavLink>
                    <NavLink href="#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</NavLink>
                    <button className="w-full py-3 bg-white text-brand-dark font-medium rounded-lg">
                        Get Started
                    </button>
                </div>
            )}
        </nav>
    );
}

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
    return (
        <Link
            href={href}
            className="text-white/80 hover:text-white transition-colors text-sm font-medium tracking-wide"
            onClick={onClick}
        >
            {children}
        </Link>
    );
}
