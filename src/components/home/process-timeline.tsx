"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import clsx from "clsx";

const steps = [
    { title: "Upload Photo", description: "Send us your high-quality photos.", number: "01" },
    { title: "3D Modeling", description: "Our artists create a digital sculpture.", number: "02" },
    { title: "3D Printing", description: "Printed with high-fidelity color technology.", number: "03" },
    { title: "Delivery", description: "Shipped securely to your doorstep.", number: "04" },
];

export default function ProcessTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="py-32 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.05),transparent_70%)] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.5%22/%3E%3C/svg%3E')] opacity-[0.05] mix-blend-overlay pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">How It Works</h2>
                </div>

                <div className="relative max-w-3xl mx-auto">
                    {/* Center Line Background */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />

                    {/* Animated Fill Line */}
                    <motion.div
                        style={{ height }}
                        className="absolute left-[50%] top-0 w-[2px] bg-accent -translate-x-1/2 origin-top"
                    />

                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={clsx(
                                    "flex items-center gap-12 relative",
                                    index % 2 === 0 ? "flex-row" : "flex-row-reverse text-right"
                                )}
                            >
                                <div className="flex-1">
                                    <span className="text-6xl font-serif text-white/5 font-bold absolute -top-10 opacity-50 select-none">
                                        {step.number}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{step.title}</h3>
                                    <p className="text-subtext">{step.description}</p>
                                </div>

                                {/* Center Dot */}
                                <div className="relative z-10 w-4 h-4 rounded-full bg-black border-2 border-accent shadow-[0_0_10px_rgba(198,161,91,0.5)] shrink-0" />

                                <div className="flex-1" /> {/* Spacer */}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
