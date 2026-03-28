"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AtHome() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="py-24 md:py-32 bg-brand-surface text-brand-cream relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center bg-brand-black/50 border border-brand-gray/10 backdrop-blur-sm p-8 md:p-12 lg:p-16">

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="md:col-span-2 relative aspect-[3/4] w-full shadow-2xl"
                    >
                        <Image
                            src="/Screenshot_2026-03-28_204351.png"
                            alt="At Home Delivery"
                            fill sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center"
                        />
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            show: {
                                transition: { staggerChildren: 0.15 }
                            }
                        }}
                        className="md:col-span-3 flex flex-col justify-center py-6 md:pl-12"
                    >
                        <motion.h2 variants={fadeInUp} className="font-serif text-4xl md:text-5xl mb-6 leading-tight max-w-lg">
                            The Plus Nine One Experience, At Home
                        </motion.h2>

                        <motion.p variants={fadeInUp} className="text-brand-cream/80 text-base font-light leading-relaxed mb-10 max-w-md">
                            Our curated cocktail kits and bar bite selections bring the nocturnal excellence of The Plus Nine One Bar to your private table. Premium mixology delivery, packaged with elegance.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 items-center w-max">
                            <button className="bg-brand-gold text-brand-black px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-brand-cream hover:text-brand-black transition-all duration-300 w-full sm:w-auto">
                                Order Now
                            </button>
                            <button className="text-brand-gold px-8 py-3 text-xs uppercase tracking-widest font-semibold border border-transparent hover:border-brand-gold transition-all duration-300 w-full sm:w-auto">
                                See Menu
                            </button>
                        </motion.div>
                    </motion.div>

                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />
        </section>
    );
}
