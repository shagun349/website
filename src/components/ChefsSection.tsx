"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const chefs = [
    {
        name: "Aarav Singh",
        role: "Executive Chef, NYC",
        image: "/613177879_17869574925515291_7450793412612316641_n.jpg",
        speed: [100, -100]
    },
    {
        name: "Meera Das",
        role: "Pastry Chef, Paris",
        image: "/615405635_17869574943515291_5198707841758338262_n.jpg",
        speed: [250, -250]
    },
    {
        name: "Kabir Khan",
        role: "Master of Fire, Awadh",
        image: "/616178191_17869574934515291_5189960519835035465_n.jpg",
        speed: [150, -150]
    }
];

export default function ChefsSection() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    return (
        <section ref={sectionRef} className="py-24 md:py-32 bg-brand-surface text-brand-cream relative overflow-hidden flex flex-col items-center" style={{ position: "relative" }}>
            <div className="text-center mb-16 md:mb-24 z-10 px-6">
                <span className="text-brand-sienna text-xs tracking-widest uppercase font-mono mb-4 block">The Culinary Minds</span>
                <h2 className="font-serif text-5xl md:text-7xl text-brand-white">Architects of Taste</h2>
                <p className="mt-6 text-brand-gray max-w-xl mx-auto font-sans font-light leading-relaxed">
                    Three converging philosophies. From the high-heat woks of Awadh to the minimalist precision of Paris.
                    Merging into one singular +91 experience.
                </p>
            </div>

            <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-10 h-auto md:h-[100vh] md:min-h-[600px] mb-20 relative pb-20 md:pb-0">
                {chefs.map((chef, i) => {
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    const y = useTransform(scrollYProgress, [0, 1], chef.speed);

                    return (
                        <motion.div
                            key={i}
                            style={{ y }}
                            className={`relative h-[400px] md:h-[80%] rounded-xl overflow-hidden shadow-2xl ${i === 1 ? 'md:mt-24' : ''} ${i === 2 ? 'md:mt-12' : ''}`}
                        >
                            <Image
                                src={chef.image}
                                alt={chef.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-90" />
                            <div className="absolute bottom-6 left-6 pr-6">
                                <h3 className="font-serif text-2xl text-brand-white mb-1">{chef.name}</h3>
                                <span className="text-brand-sienna text-sm font-sans tracking-wide">{chef.role}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
