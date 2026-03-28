"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Legacy() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    return (
        <section id="experience" className="py-24 md:py-32 bg-brand-black text-brand-cream border-y border-brand-surface">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Text */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col max-w-lg"
                    >
                        <motion.p variants={fadeInUp} className="text-brand-gray text-xs uppercase tracking-widest mb-4">
                            Private Events
                        </motion.p>

                        <motion.h2 variants={fadeInUp} className="font-serif text-5xl md:text-6xl mb-6 leading-tight">
                            The Stage for your<br />
                            <span className="italic">Legacy</span>
                        </motion.h2>

                        <motion.p variants={fadeInUp} className="text-brand-cream/80 text-base font-light leading-relaxed mb-12">
                            Whether an intimate gathering or a grand celebration, our event spaces provide a sophisticated backdrop tailored to the rhythm of your evening at The Plus Nine One.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex gap-16 mb-12">
                            <div>
                                <p className="text-brand-gold font-serif text-4xl mb-2">200+</p>
                                <p className="text-brand-gray text-xs uppercase tracking-widest">Events Curated</p>
                            </div>
                            <div>
                                <p className="text-brand-gold font-serif text-4xl mb-2">3</p>
                                <p className="text-brand-gray text-xs uppercase tracking-widest">Distinct Spaces</p>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp}>
                            <button className="px-8 py-3 border border-brand-cream/20 text-brand-cream text-xs uppercase tracking-widest font-semibold hover:border-brand-gold hover:text-brand-gold transition-colors w-max">
                                Download Prospectus
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] bg-brand-surface"
                    >
                        <Image
                            src="/Screenshot_2026-03-28_204339.png"
                            alt="The Stage for your Legacy"
                            fill sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-brand-cream/10 z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
