"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    const y2 = useTransform(scrollYProgress, [0.3, 0.6], [100, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

    const y3 = useTransform(scrollYProgress, [0.6, 0.9], [100, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);

    return (
        <section ref={containerRef} className="py-32 md:py-60 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.h2
                    style={{ y: y1, opacity: opacity1 }}
                    className="text-4xl md:text-6xl font-serif font-bold text-white mb-8"
                >
                    Every memory is precious.
                </motion.h2>

                <motion.h2
                    style={{ y: y2, opacity: opacity2 }}
                    className="text-4xl md:text-6xl font-serif font-bold text-subtext/50 mb-8"
                >
                    Every moment deserves to live forever.
                </motion.h2>

                <motion.h2
                    style={{ y: y3, opacity: opacity3 }}
                    className="text-4xl md:text-6xl font-serif font-bold text-accent"
                >
                    We turn your photo into reality.
                </motion.h2>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-10 w-32 h-32 border border-accent/20 rounded-full animate-slow-spin opacity-20 pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-64 h-64 border border-white/10 rounded-full animate-float opacity-20 pointer-events-none" />
        </section>
    );
}
