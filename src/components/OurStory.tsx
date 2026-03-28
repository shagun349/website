"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function OurStory() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start center", "end end"]
    });

    // We animate clip-path from 0% circle to heavily expanding circle > 100%
    const clipPath = useTransform(scrollYProgress, [0, 1], ["circle(0% at 50% 50%)", "circle(150% at 50% 50%)"]);

    return (
        <section ref={sectionRef} className="relative h-[200vh] bg-[#1c1310] overflow-visible" style={{ position: "relative" }}>
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

                {/* The Base Raw Layer: Mimicking grainy clay texture using CSS backgrounds */}
                <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center z-0"
                    style={{
                        background: 'radial-gradient(circle at center, #2e1d16 0%, #1c1310 100%)',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`
                    }}>
                    <span className="text-brand-sienna text-xl uppercase tracking-[0.3em] font-mono mb-6">Our Foundation</span>
                    <h2 className="font-serif text-5xl md:text-8xl text-brand-clay opacity-60 px-4 text-center">Raw Potential</h2>
                </div>

                {/* The Refined Plated Dish Layer: Wiped in using clip-path */}
                <motion.div
                    style={{ WebkitClipPath: clipPath, clipPath }}
                    className="absolute inset-0 w-full h-full z-10 bg-brand-black"
                >
                    <Image
                        src="/Screenshot_2026-03-28_204351.png"
                        alt="High Gloss Plated Dish"
                        fill
                        sizes="100vw"
                        className="object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-brand-black/40 backdrop-blur-[2px]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-brand-white text-xl uppercase tracking-[0.3em] font-mono mb-6">Our Process</span>
                        <h2 className="font-serif text-5xl md:text-8xl text-brand-cream shadow-black/50 drop-shadow-2xl">Refined Perfection</h2>
                        <p className="mt-6 md:mt-8 text-brand-cream max-w-lg font-sans font-light text-base md:text-lg">
                            We take humble, rustic ingredients and elevate them using global techniques.
                            From terracotta to fine dining.
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
