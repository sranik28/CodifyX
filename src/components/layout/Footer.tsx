import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-brand-dark border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-6 md:mb-0">
                    <Link href="/" className="text-xl font-bold tracking-tighter">
                        AURA<span className="text-brand-primary">.ai</span>
                    </Link>
                    <p className="text-white/40 text-sm mt-2">© {new Date().getFullYear()} Aura Intelligence.</p>
                </div>

                <div className="flex space-x-6">
                    <FooterLink href="#">Privacy</FooterLink>
                    <FooterLink href="#">Terms</FooterLink>
                    <FooterLink href="#">Twitter</FooterLink>
                    <FooterLink href="#">LinkedIn</FooterLink>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="text-white/40 hover:text-white transition-colors text-sm">
            {children}
        </Link>
    );
}
