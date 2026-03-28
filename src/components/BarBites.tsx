"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BarBites() {
    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    const menuItems = [
        {
            title: "The Infusion Platter",
            description: "Premium seasonal assortment with curated pairings",
        },
        {
            title: "Artisanal Small Plates",
            description: "Contemporary bites elevated beyond standard fare",
        },
    ];

    return (
        <section id="bites" className="py-24 md:py-32 bg-brand-surface text-brand-cream overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                    {/* Left image side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative aspect-[4/5] w-full max-w-md mx-auto"
                    >
                        <div className="absolute inset-0 bg-brand-gold/10 -m-4 z-0" />
                        <div className="relative z-10 w-full h-full border border-brand-gray/20 bg-brand-black p-2">
                            <div className="relative w-full h-full overflow-hidden">
                                <Image
                                    src="/Screenshot_2026-03-28_204256.png"
                                    alt="Bar Bites"
                                    fill sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right text side */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col justify-center max-w-md"
                    >
                        <motion.p variants={fadeInUp} className="text-brand-gray text-xs uppercase tracking-widest mb-4">
                            Menu On Demand
                        </motion.p>

                        <motion.h2 variants={fadeInUp} className="font-serif text-5xl md:text-6xl mb-8">
                            Bar Bites
                        </motion.h2>

                        <motion.p variants={fadeInUp} className="text-brand-cream/80 text-base font-light leading-relaxed mb-12">
                            Layered smartphone designed for sharing, from artisanal infusions to global tapas. Our kitchen offers the Plus Nine One signature quality in an approachable lounge setting.
                        </motion.p>

                        <div className="space-y-8">
                            {menuItems.map((item, index) => (
                                <motion.div key={index} variants={fadeInUp}>
                                    <h3 className="text-brand-gold font-serif text-xl mb-2">{item.title}</h3>
                                    <p className="text-brand-gray text-sm font-light italic">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
