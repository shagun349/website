"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const items = [
    { id: 1, color: "#c8a45e", label: "Aromatic Blend", image: "/613177879_17869574925515291_7450793412612316641_n.jpg" },
    { id: 2, color: "#c8a45e", label: "Spiced Infusion", image: "/615405635_17869574943515291_5198707841758338262_n.jpg" },
    { id: 3, color: "#c8a45e", label: "Crisp Refresh", image: "/616178191_17869574934515291_5189960519835035465_n.jpg" },
    { id: 4, color: "#c8a45e", label: "Mahi Mahi Alleppey Curry", image: "/624827199_17871604272515291_1453336122745784358_n.jpg" },
    { id: 5, color: "#c8a45e", label: "Tandoori Octopus", image: "/637716337_17874124128515291_5577447114406682003_n.jpg" },
    { id: 6, color: "#c8a45e", label: "Dahi Tikki Chaat", image: "/655258778_17878114335515291_8278534304738833938_n.jpg" },
];

export default function FoodMenu() {
    const targetRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Map 0 -> 1 scroll progress to a horizontal translation
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

    return (
        <section ref={targetRef} className="bg-brand-black w-full" style={{ position: "relative", height: "300vh" }}>
            <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
                <div className="text-center mb-12 shrink-0">
                    <p className="text-brand-gold text-xs uppercase tracking-widest mb-4">Culinary Canvas</p>
                    <h2 className="font-serif text-5xl md:text-7xl text-brand-cream max-w-3xl mx-auto leading-tight">
                        The Tasting <span className="italic">Menu</span>
                    </h2>
                </div>

                <motion.div style={{ x }} className="flex w-max gap-4 md:gap-8 px-8 md:px-[10vw]">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="shrink-0 w-[80vw] md:w-[400px] h-[50vh] md:h-[500px] rounded-xl relative overflow-hidden bg-cover bg-center border border-brand-surface shadow-2xl"
                            style={{ backgroundImage: `url(${item.image})` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-black/20 to-transparent" />
                            <div className="absolute bottom-8 left-8 z-10 pr-8">
                                <span className="text-brand-gold text-xs font-mono block mb-2 tracking-widest">
                                    0{item.id}
                                </span>
                                <h3 className="font-serif text-3xl font-semibold text-brand-cream leading-snug">
                                    {item.label}
                                </h3>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
