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

                <div className="flex flex-col items-center">
                    <div className="relative h-[60vh] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                        <video
                            src="/metamorphosis.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <p className="mt-4 text-brand-gray text-sm tracking-[0.15em] uppercase font-sans font-light">Tiger prawn tartare</p>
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
                </div>
            </div>
        </section>
    );
}
