"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const signatureDishes = [
    {
        title: "The Bird Seekh",
        image: "/Screenshot_2026-03-28_204308.png",
        root: "Tandoor-charred Chicken",
        technique: "36-Hour Confit & Smoke Infusion"
    },
    {
        title: "Truffle Galouti",
        image: "/Screenshot_2026-03-28_204325.png",
        root: "Smoked Jackfruit",
        technique: "Whipped Emulsion & Micro-herbs"
    },
    {
        title: "Malabar Tartare",
        image: "/Screenshot_2026-03-28_204339.png",
        root: "Raw Tuna Catch",
        technique: "Kokum Citrus Cure"
    }
];

export default function DeconstructedDishes() {
    return (
        <section className="py-24 md:py-32 bg-brand-black text-brand-cream relative">
            <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <span className="text-brand-sienna text-xs uppercase tracking-widest font-mono mb-4 block">Deconstructed</span>
                <h2 className="font-serif text-4xl md:text-6xl max-w-2xl mx-auto">Root <span className="italic font-light text-brand-clay">&amp;</span> Technique</h2>
                <p className="mt-6 text-brand-gray font-sans font-light max-w-xl mx-auto">
                    Every dish is a conversation between raw Indian origins and refined global mastery.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {signatureDishes.map((dish, idx) => (
                    <motion.div
                        key={idx}
                        className="relative h-[450px] w-full group overflow-hidden rounded-xl border border-brand-surface cursor-pointer ring-1 ring-transparent hover:ring-brand-sienna/50 transition-all duration-[600ms] ease-in-out"
                    >
                        {/* Background Image zooming on hover */}
                        <div className="absolute inset-0 w-full h-full">
                            <Image
                                src={dish.image}
                                alt={dish.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transform transition-transform duration-[600ms] ease-in-out group-hover:scale-105"
                            />
                        </div>

                        {/* Always visible gradient for bottom text */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                        {/* Title at the bottom */}
                        <div className="absolute bottom-8 left-8 z-10">
                            <h3 className="font-serif text-2xl md:text-3xl text-brand-white leading-tight pr-4">{dish.title}</h3>
                        </div>

                        {/* The elegant text box fading in on hover */}
                        <div className="absolute inset-0 bg-brand-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-[600ms] ease-in-out flex flex-col justify-center items-center text-center p-8">
                            <div className="border border-brand-sienna/30 p-8 rounded-lg bg-brand-surface/80 shadow-2xl backdrop-blur-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-[600ms] ease-out">
                                <h4 className="font-serif text-brand-gold text-lg mb-1">Root</h4>
                                <p className="font-sans text-brand-cream text-sm tracking-wide uppercase mb-6">{dish.root}</p>

                                <h4 className="font-serif text-brand-gold text-lg mb-1">Technique</h4>
                                <p className="font-sans text-brand-cream text-sm tracking-wide uppercase">{dish.technique}</p>
                            </div>
                        </div>

                    </motion.div>
                ))}
            </div>
        </section>
    );
}
