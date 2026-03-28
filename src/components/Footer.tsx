"use client";

import Link from "next/link";
import Image from "next/image";
import { Share2, Mail, Globe } from "lucide-react";

export default function Footer() {
    const footerLinks = {
        navigation: ["Cocktails", "Bar Bites", "Experience"],
        explore: ["Our Story", "Events", "Contact"],
        legal: ["Terms of Use", "Privacy Policy", "Accessibility"],
    };

    return (
        <footer className="bg-brand-black text-brand-cream border-t border-brand-surface pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Logo & Info */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-4 mb-6 group">
                            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border border-brand-sienna/50 group-hover:border-brand-gold transition-colors shadow-lg shrink-0">
                                <Image src="/logo.jpg" alt="+91 Logo" fill sizes="96px" className="object-cover" />
                            </div>
                            <span className="font-serif text-3xl font-bold tracking-[0.1em] text-brand-cream uppercase lg:whitespace-nowrap">Plus Nine One</span>
                        </Link>
                        <p className="text-brand-gray text-sm font-light leading-relaxed max-w-sm">
                            Curating the city&apos;s most nocturnal escapes through atmosphere, alchemy, and the art of the midnight oasis.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="text-brand-gold text-xs uppercase tracking-widest font-semibold mb-6">Navigation</h4>
                        <ul className="space-y-4">
                            {footerLinks.navigation.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-brand-gray text-sm hover:text-brand-cream transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-brand-gold text-xs uppercase tracking-widest font-semibold mb-6">Explore</h4>
                        <ul className="space-y-4">
                            {footerLinks.explore.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-brand-gray text-sm hover:text-brand-cream transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-brand-gold text-xs uppercase tracking-widest font-semibold mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-brand-gray text-sm hover:text-brand-cream transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-brand-surface pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-brand-gray text-xs tracking-wider">
                        &copy; 2026 THE PLUS NINE ONE BAR. CURATED BY NOCTURNAL.
                    </p>

                    <div className="flex space-x-6 text-brand-gray">
                        <Link href="#" className="hover:text-brand-gold transition-colors">
                            <Share2 size={18} />
                        </Link>
                        <Link href="#" className="hover:text-brand-gold transition-colors">
                            <Mail size={18} />
                        </Link>
                        <Link href="#" className="hover:text-brand-gold transition-colors">
                            <Globe size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
