"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const chefs = [
    {
        name: "Alexander Gedo",
        role: "Chef",
        image: "/chef_alexander_gedo_1774747662198.png",
        speed: [100, -100]
    },
    {
        name: "Himanshu Meena",
        role: "Chef",
        image: "/chef_himanshu_meena_1774747677596.png",
        speed: [250, -250]
    },
    {
        name: "Zoheb Qureshi",
        role: "Chef",
        image: "/chef_zoheb_qureshi_1774747693762.png",
        speed: [150, -150]
    },
    {
        name: "Sandeep Singh",
        role: "Chef",
        image: "/chef_sandeep_singh_1774747708413.png",
        speed: [200, -200]
    }
];

function ChefCard({ chef, index, scrollYProgress }: { chef: any; index: number; scrollYProgress: MotionValue<number> }) {
    const y = useTransform(scrollYProgress, [0, 1], chef.speed);

    return (
        <motion.div
            style={{ y }}
            className={`relative h-[400px] md:h-[80%] rounded-xl overflow-hidden shadow-2xl ${index % 2 !== 0 ? 'md:mt-16' : ''}`}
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
}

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
                    Four converging philosophies. From the high-heat woks of Awadh to the minimalist precision of Paris.
                    Merging into one singular +91 experience.
                </p>
            </div>

            <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 h-auto md:h-[100vh] md:min-h-[600px] mb-20 relative pb-20 md:pb-0">
                {chefs.map((chef, i) => (
                    <ChefCard key={i} chef={chef} index={i} scrollYProgress={scrollYProgress} />
                ))}
            </div>
        </section>
    );
}
