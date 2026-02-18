"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Maximize2, X } from "lucide-react";

const samples = [
    { id: 1, src: "/hero-1.jpg", title: "Luxury Figure" },
    { id: 2, src: "/hero-2.jpg", title: "Detail View" },
    { id: 3, src: "/hero-3.jpg", title: "Custom Portrait" },
    { id: 4, src: "/hero-1.jpg", title: "Family Gift" },
];

export default function SamplePreview() {
    const [selectedImg, setSelectedImg] = useState<string | null>(null);

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif text-white font-bold mb-4">Sample Previews</h2>
                    <p className="text-subtext max-w-2xl mx-auto">Explore some of our handcrafted masterpieces created for clients across Pan India.</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {samples.map((sample, index) => (
                        <motion.div
                            key={sample.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative aspect-square group cursor-pointer overflow-hidden rounded-2xl"
                            onClick={() => setSelectedImg(sample.src)}
                        >
                            <img
                                src={sample.src}
                                alt={sample.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Maximize2 className="text-accent w-8 h-8 transform scale-0 group-hover:scale-100 transition-transform duration-300" />
                            </div>
                            <div className="absolute bottom-4 left-4">
                                <p className="text-white text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {sample.title}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {selectedImg && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[10001] bg-black/95 flex items-center justify-center p-4 md:p-12"
                    onClick={() => setSelectedImg(null)}
                >
                    <button className="absolute top-8 right-8 text-white hover:text-accent transition-colors">
                        <X size={32} />
                    </button>
                    <motion.img
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        src={selectedImg}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl shadow-accent/20"
                    />
                </motion.div>
            )}
        </section>
    );
}
