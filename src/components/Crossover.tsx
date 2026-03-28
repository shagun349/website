"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Crossover() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const opacityRaw = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [1, 1, 0, 0]);
    const opacityRefined = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 0, 1, 1]);
    const scaleCombined = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

    return (
        <section ref={containerRef} className="py-24 md:py-40 bg-brand-surface border-y border-brand-black/50 relative" style={{ position: "relative" }}>
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Visual Morphing Area */}
                <div className="relative h-[60vh] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                    <motion.div style={{ scale: scaleCombined }} className="w-full h-full relative">
                        {/* Fake Raw Jackfruit Image */}
                        <motion.div style={{ opacity: opacityRaw }} className="absolute inset-0 w-full h-full">
                            <Image
                                src="/Screenshot_2026-03-28_204242.png"
                                alt="Raw Ingredient"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover sepia-[0.3] brightness-75"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="font-serif italic text-5xl md:text-6xl text-brand-white/80 mix-blend-overlay text-center px-4">The Jackfruit</h3>
                            </div>
                        </motion.div>

                        {/* Morphing into Sophisticated Taco */}
                        <motion.div style={{ opacity: opacityRefined }} className="absolute inset-0 w-full h-full">
                            <Image
                                src="/Screenshot_2026-03-28_204256.png"
                                alt="Sophisticated Taco Plating"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-12 p-6">
                                <h3 className="font-serif italic text-4xl md:text-5xl text-brand-gold text-center px-4">Smoked Pulled Taco</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Text Context Area */}
                <div className="flex flex-col justify-center">
                    <span className="text-brand-forest font-bold text-xs uppercase tracking-[0.2em] mb-4">Crossover Culinary</span>
                    <h2 className="font-serif text-4xl md:text-7xl text-brand-cream leading-tight mb-6 md:mb-8">
                        The Metamorphosis
                    </h2>
                    <p className="text-brand-gray font-sans font-light leading-relaxed text-lg mb-6">
                        We don&apos;t just serve food; we narrate its journey. Watch as humble street staples and raw earth offerings magically transform before your eyes.
                    </p>
                    <p className="text-brand-clay font-sans italic">
                        Scroll to witness the transition from raw Jackfruit to our signature smoked taco.
                    </p>
                </div>
            </div>
        </section>
    );
}
