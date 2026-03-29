"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [background, setBackground] = useState("transparent");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        // Hide navbar on scroll down, show on scroll up
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        // Add solid background after scrolling past Hero
        if (latest > 100) {
            setBackground("rgba(10, 10, 10, 0.95)");
        } else {
            setBackground("transparent");
        }
    });

    const navLinks = [
        { name: "Menu", href: "/menu" },
        { name: "Cocktails", href: "#cocktails" },
        { name: "Bar Bites", href: "#bites" },
        { name: "The Experience", href: "#experience" },
        { name: "Reservations", href: "#reservations" },
    ];

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{ backgroundColor: background }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-sm transition-colors duration-300"
        >
            <Link href="/" className="font-serif font-bold italic tracking-wider whitespace-nowrap flex items-center gap-4 group">
                <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border border-brand-sienna/50 group-hover:border-brand-gold transition-colors shadow-lg shrink-0">
                    <Image src="/logo.jpg" alt="+91 Logo" fill sizes="64px" className="object-cover" priority />
                </div>
                <span className="text-lg md:text-xl text-brand-cream hidden sm:inline-block uppercase tracking-[0.2em] font-light">Plus Nine One</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
                <ul className="flex items-center space-x-6 text-sm uppercase tracking-widest text-brand-cream/80">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className="hover:text-brand-gold transition-colors">
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <button className="px-6 py-2 border border-brand-gold text-brand-gold text-sm uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-colors">
                    Reserve
                </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-brand-cream"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 bg-brand-black border-t border-brand-surface p-6 flex flex-col space-y-6 md:hidden shadow-xl"
                >
                    <ul className="flex flex-col space-y-4 text-center text-sm uppercase tracking-widest text-brand-cream/80">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="hover:text-brand-gold transition-colors block py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <button className="w-full px-6 py-3 border border-brand-gold text-brand-gold text-sm uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-colors">
                        Reserve
                    </button>
                </motion.div>
            )}
        </motion.nav>
    );
}
