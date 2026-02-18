"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import Button from "@/components/ui/button";
import Image from "next/image";



const categories = ["All", "Couples", "Wedding", "Family", "Birthday"];

const galleryItems = [
    { id: 1, src: "/hero-1.jpg", title: "Anniversary Special", category: "Couples" },
    { id: 2, src: "/hero-2.jpg", title: "Royal Wedding", category: "Wedding" },
    { id: 3, src: "/hero-3.jpg", title: "Family Reunion", category: "Family" },
    { id: 4, src: "/hero-1.jpg", title: "Birthday Joy", category: "Birthday" },
    { id: 5, src: "/hero-2.jpg", title: "Forever Together", category: "Couples" },
    { id: 6, src: "/hero-3.jpg", title: "Eternal Vows", category: "Wedding" },
    { id: 7, src: "/hero-1.jpg", title: "Generations", category: "Family" },
    { id: 8, src: "/hero-2.jpg", title: "Milestone Birthday", category: "Birthday" },
];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedImg, setSelectedImg] = useState<string | null>(null);

    const filteredItems = activeCategory === "All"
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <div className="pt-32 pb-24 min-h-screen bg-background">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Gallery</h1>
                    <p className="text-subtext max-w-2xl mx-auto italic">
                        &quot;A photograph captures a moment, but a 3D statue preserves its soul.&quot;
                    </p>

                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 border ${activeCategory === cat
                                ? "bg-accent border-accent text-black"
                                : "bg-transparent border-white/10 text-subtext hover:border-accent/50 hover:text-white"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary cursor-pointer"
                                onClick={() => setSelectedImg(item.src)}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    unoptimized={item.src.startsWith('http')}
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Maximize2 className="text-accent w-10 h-10 transform scale-50 group-hover:scale-100 transition-all duration-300" />
                                </div>

                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-accent text-[10px] uppercase tracking-widest block mb-1">
                                        {item.category}
                                    </span>
                                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[10001] bg-black/98 flex items-center justify-center p-4"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button className="absolute top-8 right-8 text-white hover:text-accent transition-colors z-[10002]">
                            <X size={32} />
                        </button>
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-5xl max-h-[80vh] w-full h-full flex items-center justify-center"
                        >
                            <Image
                                src={selectedImg}
                                alt="Selected Gallery Item"
                                fill
                                className="object-contain rounded-lg shadow-2xl shadow-accent/20 border border-white/5"
                                unoptimized={selectedImg.startsWith('http')}
                            />
                        </motion.div>

                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
