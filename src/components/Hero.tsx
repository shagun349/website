"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    const container: any = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    };

    const item: any = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Screenshot_2026-03-28_204242.png"
                    alt="The Plus Nine One - Bar Setup"
                    fill sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    className="object-cover object-center opacity-60 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-brand-black/20 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-black/50 via-transparent to-brand-black" />
            </div>

            {/* Content */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto mt-20"
            >
                <motion.div variants={item} className="mb-4">
                    <p className="text-brand-gold text-xs md:text-sm uppercase tracking-[0.3em] font-medium">
                        Midnight Access
                    </p>
                </motion.div>

                <motion.h1
                    variants={item}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight drop-shadow-lg"
                >
                    Curators of the <br />
                    <span className="italic font-light">Nocturnal</span>
                </motion.h1>

                <motion.p
                    variants={item}
                    className="text-brand-cream/80 text-sm md:text-base max-w-lg mb-10 font-sans font-light tracking-wide"
                >
                    Where the city&apos;s most creative minds meet in an unparalleled space of supreme culinary alchemy, spirits, and ambiance.
                </motion.p>

                <motion.div variants={item} className="flex flex-col sm:flex-row gap-6 items-center">
                    <button className="bg-brand-gold text-brand-black px-8 py-3 text-sm uppercase tracking-widest font-semibold hover:bg-brand-cream hover:text-brand-black transition-all duration-300">
                        The Menus
                    </button>
                    <button className="text-brand-gold px-8 py-3 text-sm uppercase tracking-widest font-semibold border border-transparent hover:border-brand-gold transition-all duration-300">
                        Reserve a Table
                    </button>
                </motion.div>
            </motion.div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold/0 via-brand-gold to-brand-gold/0 relative overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 64] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        className="w-full h-1/2 bg-brand-gold absolute top-0"
                    />
                </div>
            </motion.div>
        </section>
    );
}
