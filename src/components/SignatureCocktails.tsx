"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SignatureCocktails() {
    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section id="cocktails" className="py-24 md:py-32 bg-brand-black text-brand-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header section */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8"
                >
                    <div>
                        <motion.p variants={fadeInUp} className="text-brand-gold text-xs uppercase tracking-widest mb-4">
                            The Flavor
                        </motion.p>
                        <motion.h2 variants={fadeInUp} className="font-serif text-5xl md:text-6xl max-w-lg leading-tight">
                            Signature<br />Cocktails
                        </motion.h2>
                    </div>
                    <motion.div variants={fadeInUp} className="max-w-sm">
                        <p className="text-brand-cream/80 text-sm font-light leading-relaxed">
                            Awaken senses in energy where every previous performance was mere ingredient - tailored and refined.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Grid section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* Large Left Item (Main) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-8 relative group overflow-hidden bg-brand-surface aspect-square lg:aspect-auto lg:h-[600px]"
                    >
                        <Image
                            src="/Screenshot_2026-03-28_204308.png"
                            alt="The Mixologist's Deck"
                            fill sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                            <h3 className="font-serif text-3xl md:text-4xl mb-3">The Mixologist&apos;s Deck</h3>
                            <p className="text-brand-cream/80 font-light text-sm max-w-md mb-6">
                                Our flagship tasting experience merging traditional spirits with unique, sustainably sourced botanicals.
                            </p>
                            <button className="flex items-center gap-3 text-brand-gold text-xs uppercase tracking-widest font-semibold group/btn w-max">
                                More About Deck <ArrowRight size={16} className="transform group-hover/btn:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Column Items */}
                    <div className="lg:col-span-4 flex flex-col gap-6 h-full">

                        {/* Top Right */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative group overflow-hidden bg-brand-surface flex-1 min-h-[290px]"
                        >
                            <div className="absolute inset-0 h-1/2">
                                <Image
                                    src="/Screenshot_2026-03-28_204325.png"
                                    alt="Lobster Room"
                                    fill sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute top-1/2 bottom-0 w-full p-6 md:p-8 bg-brand-surface flex flex-col justify-center">
                                <h3 className="font-serif text-2xl mb-2">Lobster Room</h3>
                                <p className="text-brand-gray text-xs font-light mb-4 line-clamp-2">
                                    Reserved for seafood splurges paired beautifully with curated discerning spirits.
                                </p>
                                <button className="text-brand-gold text-[10px] uppercase tracking-widest font-semibold hover:text-brand-cream transition-colors w-max">
                                    Explore Menu Room
                                </button>
                            </div>
                        </motion.div>

                        {/* Bottom Right */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="relative group overflow-hidden outline outline-1 outline-brand-gray/10 flex-1 min-h-[290px] p-6 md:p-8 flex flex-col justify-center"
                        >
                            <div className="mb-6 h-32 w-full relative">
                                <Image
                                    src="/Screenshot_2026-03-28_204339.png"
                                    alt="Private Cellar"
                                    fill sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="font-serif text-2xl mb-2 text-brand-gold">Private Cellar</h3>
                            <p className="text-brand-gray text-xs font-light mb-4">
                                An intimate sanctuary showcasing rare pours and exclusive selection.
                            </p>
                            <button className="text-brand-gold text-[10px] uppercase tracking-widest font-semibold hover:text-brand-cream transition-colors w-max">
                                Inquire Access
                            </button>
                        </motion.div>

                    </div>
                </div>

            </div>
        </section>
    );
}
