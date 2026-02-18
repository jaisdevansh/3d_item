"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/glass-card";
import { Eye, Hammer, Award, Truck } from "lucide-react";

const features = [
    {
        icon: Eye,
        title: "Ultra Realistic Detail",
        description: "Every expression, wrinkle, and texture captured with sub-millimeter precision.",
    },
    {
        icon: Hammer,
        title: "Handcrafted Precision",
        description: "Expert artists refine every model to ensure perfect likeness and emotion.",
    },
    {
        icon: Award,
        title: "Premium Materials",
        description: "Printed using high-grade sandstone and resin for a luxury finish that lasts.",
    },
    {
        icon: Truck,
        title: "Pan India Delivery",
        description: "Secure, tamper-proof packaging delivered anywhere in India with care.",
    },
];

export default function FeaturesSection() {
    return (
        <section className="py-24 relative bg-secondary/30">
            {/* Background texture/noise if needed */}

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h3 className="text-accent uppercase tracking-widest text-sm font-bold mb-4">Why Choose Us</h3>
                    <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">The Gold Standard</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center mb-6 text-black shadow-lg shadow-accent/20">
                                    <feature.icon size={32} />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-4">{feature.title}</h4>
                                <p className="text-subtext text-sm leading-relaxed">{feature.description}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
