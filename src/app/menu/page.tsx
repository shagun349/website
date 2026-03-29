"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

const menuData = [
    {
        category: "Bar Bites",
        items: [
            { name: "Bird Seekh", desc: "Quail, Duck & Chicken Mince, Cranberry Chutney, Green Apple Pickle", price: 795 },
            { name: "Tofu Plus Nine One", desc: "Agedashi Tofu, 65 Masala, Curry Furikake or Crispy-fried Curry Leaves", price: 725 },
            { name: "Crispy Confit Hasselback Potatoes", desc: "Sour Cream, Tempura Tanuki, Plus 91 Masala", price: 495 },
            { name: "Lamb Liver Pâté", desc: "Aam Papad & Pineapple Chutney, Muhammara, Smoked White Butter", price: 625 },
        ]
    },
    {
        category: "Plus Nine One Chakhna",
        fixedPrice: 425,
        items: [
            { name: "Khamiri Puffs" },
            { name: "Dehydrated Crackers" },
            { name: "House-made Smoked White Butter" },
            { name: "Popcorn" },
        ]
    },
    {
        category: "Sattu Taqueria",
        items: [
            { name: "Bhuna Jackfruit", desc: "Braised Jack Fruit, Bhuna Masala, Sour Cream", price: 595 },
            { name: "Champaran Baby Goat", desc: "Baby Goat Adobada, Champaran Masala, Sour Cream", price: 645 },
        ]
    },
    {
        category: "Mains",
        items: [
            { name: "Mutton Keema", desc: "Slow-cooked Keema, Onsen Egg, Smoked Butter Brioche", price: 995 },
            { name: "Ossobucco Nihari", desc: "Buffalo Ossobucco, Green Chili, Ginger, Khamiri Roti", price: 1345 },
            { name: "Mahi-Mahi Alleppey", desc: "Coconut-Mango Alleppey Curry, Mahi Mahi Paupiette, Charred Calamari", price: 1495 },
            { name: "Wild Mushroom Yakhni", desc: "Fresh Shiitake, Wood Ear Mushrooms, Porcini", price: 1395 },
            { name: "Pepper Makhni — Paneer", desc: "Farm Fresh Paneer, Roasted Pepper Masala, Plus Nine One Chili Oil", price: 925 },
            { name: "Pepper Makhni — Chicken", desc: "Chicken Breast Farci, Roasted Pepper Masala, Plus Nine One Chili Oil", price: 875 },
        ]
    },
    {
        category: "Breads",
        items: [
            { name: "Khamiri Roti", price: 150 },
            { name: "Sattu Parantha", price: 200 },
            { name: "Pitai Parantha", price: 150 },
            { name: "Ragi Bhakri", price: 200 },
            { name: "Podi Dosa", price: 200 },
            { name: "Baby Naan", price: 150 },
        ]
    },
    {
        category: "House Kulcha",
        items: [
            { name: "Goan Chorizo", price: 475 },
            { name: "Green Pea and Spanish Chevre", price: 395 },
            { name: "Sun-dried Tomato Fresh Mozzarella", price: 425 },
        ]
    },
    {
        category: "Sides",
        items: [
            { name: "Govindbhoq", desc: "Sweet Short Grain Rice Finished with Artisanal Ghee", price: 445 },
            { name: "Bombay Masala Biryani", desc: "Braised and Roasted Chicken, Aloo Bukhara, Bombay Masala", price: 1095 },
            { name: "Gucchi Matar Pulao", desc: "Wild Morel Mushrooms, English Peas, Saffron-ghee Rice", price: 1825 },
            { name: "Daal Dhungar", desc: "Black Lentils, Kidney Beans, Dhungar-smoked Ghee", price: 525 },
        ]
    },
    {
        category: "Desserts",
        items: [
            { name: "Chenna Cheesecake", desc: "Plus Nine One Chenna Cheesecake, Gondhoraj Lemon Ice Cream", price: 725 },
            { name: "Caramelised Jaggery Payesh", desc: "Bengali Payesh, Rice Cake, Jaggery Sesame Ice Cream", price: 575 },
            { name: "Dulce Banana Cake", desc: "Miso Caramel Banana Cake, Pecan Rocher, Caramelized White Chocolate Ice Cream", price: 695 },
            { name: "Masala Chai", desc: "Masala-chai Crémeux, Saffron Custard, French Butter Khaari", price: 745 },
            { name: "Warm Apple Cake", desc: "Frangipane Apple Cake, Caramelized Apple, Spiced Apple Sorbet", price: 545 },
        ]
    },
    {
        category: "House Ice Creams",
        fixedPrice: 395,
        items: [
            { name: "Gondhoraj" },
            { name: "French Vanilla" },
            { name: "Jaggery & Sesame" },
            { name: "Caramelized White Chocolate" },
        ]
    },
    {
        category: "Sorbet Selection",
        fixedPrice: 395,
        items: [
            { name: "Spiced Apple & Cinnamon" },
            { name: "Avocado Sorbet" },
        ]
    },
    {
        category: "Soft Beverages",
        items: [
            { name: "Red Bull", price: 345 },
            { name: "Coke", price: 245 },
            { name: "Diet Coke", price: 245 },
            { name: "Sprite", price: 245 },
            { name: "Tonic", price: 245 },
            { name: "Gingerale", price: 245 },
            { name: "Soda", price: 245 },
            { name: "Canned Juice", price: 245 },
            { name: "Sparkling Water", price: 325 },
            { name: "Still Water", price: 245 },
        ]
    },
    {
        category: "Tea & Coffee",
        fixedPrice: 325,
        items: [
            { name: "Americano" },
            { name: "Double Espresso" },
            { name: "Flat White" },
            { name: "Latte" },
            { name: "Cappuccino" },
            { name: "Mochaccino" },
            { name: "Macchiato" },
            { name: "Matcha" },
            { name: "Green Tea" },
            { name: "Earl Grey Tea" },
            { name: "Assam Black Tea" },
            { name: "Chamomile Tea" },
            { name: "Mint Tea" },
            { name: "English Breakfast Tea" },
        ]
    },
];

interface MenuItem {
    name: string;
    desc?: string;
    price?: number;
}

interface MenuCategory {
    category: string;
    fixedPrice?: number;
    items: MenuItem[];
}

export default function MenuPage() {
    const categories = menuData.map(s => s.category);
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const [savedItems, setSavedItems] = useState<string[]>([]);
    const [showList, setShowList] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("pno-saved-items");
        if (stored) setSavedItems(JSON.parse(stored));
    }, []);

    const toggleItem = (itemName: string) => {
        setSavedItems(prev => {
            const updated = prev.includes(itemName)
                ? prev.filter(n => n !== itemName)
                : [...prev, itemName];
            if (typeof window !== "undefined") {
                localStorage.setItem("pno-saved-items", JSON.stringify(updated));
            }
            return updated;
        });
    };

    const clearList = () => {
        setSavedItems([]);
        if (typeof window !== "undefined") {
            localStorage.removeItem("pno-saved-items");
        }
    };

    const activeSection = menuData.find(s => s.category === activeCategory) as MenuCategory;

    return (
        <div className="min-h-screen bg-brand-black text-brand-cream">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur-md border-b border-brand-surface">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-brand-cream hover:text-brand-gold transition-colors">
                            <ArrowLeft size={22} />
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-brand-sienna/50 shrink-0">
                                <Image src="/logo.jpg" alt="+91 Logo" fill sizes="32px" className="object-cover" />
                            </div>
                            <div>
                                <h1 className="font-serif text-lg text-brand-cream leading-tight">Plus Nine One</h1>
                            </div>
                        </div>
                    </div>
                    {/* List toggle button */}
                    <button
                        onClick={() => setShowList(!showList)}
                        className="relative text-brand-cream hover:text-brand-gold transition-colors p-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15V6" /><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /><path d="M12 12H3" /><path d="M16 6H3" /><path d="M12 18H3" /></svg>
                        {savedItems.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-sienna text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                {savedItems.length}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            {/* Saved Items Drawer */}
            <AnimatePresence>
                {showList && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden bg-brand-surface border-b border-brand-surface z-30 relative"
                    >
                        <div className="max-w-5xl mx-auto px-4 py-5">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-sans text-sm uppercase tracking-wider text-brand-cream">
                                    My List ({savedItems.length})
                                </h3>
                                {savedItems.length > 0 && (
                                    <button
                                        onClick={clearList}
                                        className="text-xs text-brand-gray hover:text-brand-sienna transition-colors uppercase tracking-wider"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>
                            {savedItems.length === 0 ? (
                                <p className="text-brand-gray text-sm font-light">Tap + on items to add them to your list.</p>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {savedItems.map((name) => (
                                        <span
                                            key={name}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-black/60 rounded-full text-xs text-brand-cream font-sans"
                                        >
                                            {name}
                                            <button
                                                onClick={() => toggleItem(name)}
                                                className="text-brand-gray hover:text-brand-sienna transition-colors ml-0.5"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Category Tabs - Horizontally scrollable */}
            <nav className="sticky top-[72px] z-40 bg-brand-black/95 backdrop-blur-md border-b border-brand-surface">
                <div className="overflow-x-auto scrollbar-hide">
                    <div className="flex px-4 py-3 gap-2 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-sans whitespace-nowrap transition-all duration-300 ${activeCategory === cat
                                    ? "bg-brand-sienna text-white"
                                    : "bg-brand-surface text-brand-gray hover:text-brand-cream"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Menu Content */}
            <main className="max-w-3xl mx-auto px-4 py-8 pb-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                    >
                        {/* Category Header */}
                        <div className="mb-8">
                            <h2 className="font-serif text-3xl md:text-4xl text-brand-cream">{activeSection.category}</h2>
                            {activeSection.fixedPrice && (
                                <p className="text-brand-sienna font-sans text-sm mt-1 tracking-wide">
                                    INR {activeSection.fixedPrice}
                                </p>
                            )}
                        </div>

                        {/* Items */}
                        <div className="space-y-1">
                            {activeSection.items.map((item, idx) => {
                                const isAdded = savedItems.includes(item.name);
                                return (
                                    <div
                                        key={idx}
                                        className="flex items-start py-4 border-b border-brand-surface/50 gap-3"
                                    >
                                        {/* White photo placeholder */}
                                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-white shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-sans font-medium text-brand-cream text-[15px] leading-snug">
                                                {item.name}
                                            </h3>
                                            {item.desc && (
                                                <p className="text-brand-gray text-xs mt-1 leading-relaxed font-light">
                                                    {item.desc}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                                            {item.price && (
                                                <span className="text-brand-cream font-sans text-sm tabular-nums">
                                                    {item.price}
                                                </span>
                                            )}
                                            <button
                                                onClick={() => toggleItem(item.name)}
                                                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all duration-200 ${isAdded
                                                    ? "bg-brand-sienna text-white"
                                                    : "border border-brand-gray/40 text-brand-gray hover:border-brand-gold hover:text-brand-gold"
                                                    }`}
                                            >
                                                {isAdded ? "✓" : "+"}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Footer note */}
                <div className="mt-12 pt-6 border-t border-brand-surface text-center">
                    <p className="text-brand-gray text-xs font-sans leading-relaxed">
                        Taxes as applicable. We levy 10% service charge.<br />
                        Please inform your server of any allergies or intolerances.
                    </p>
                </div>
            </main>
        </div>
    );
}
