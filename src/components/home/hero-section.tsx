"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Button from "@/components/ui/button";
import { Upload, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Placeholder images since generation is unavailable - Replace with your own assets
// Local images provided by the user
const heroImages = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-1.jpg",
];

const letterAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
};

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { scrollY } = useScroll();

    // Scroll Parallax Effects
    const yLeft = useTransform(scrollY, [0, 500], [0, 100]); // Left side moves slower
    const scaleRight = useTransform(scrollY, [0, 500], [1, 1.1]); // Right side scales up
    const opacityHero = useTransform(scrollY, [0, 300], [1, 0]); // Fade out on scroll

    // Mouse Parallax Logic for Right Image
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-300, 300], [2, -2]), { stiffness: 50, damping: 20 });
    const rotateY = useSpring(useTransform(x, [-300, 300], [-2, 2]), { stiffness: 50, damping: 20 });

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(event.clientX - centerX);
        y.set(event.clientY - centerY);
    }

    // Auto-rotate images
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % heroImages.length);
        }, 4000); // 4 seconds per image for better viewing
        return () => clearInterval(timer);
    }, []);

    // Split headline into characters for animation
    const headlineText = "Turn Your Photo into a Real 3D Statue";
    const words = headlineText.split(" ");

    return (
        <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-background">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,161,91,0.15),transparent_70%)] animate-pulse-slow" />
                <div className="absolute top-0 right-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.5%22/%3E%3C/svg%3E')] opacity-[0.05] mix-blend-overlay" />
                {/* Floating Particles (CSS based for performance) */}
                <div className="absolute inset-0 overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute rounded-full bg-accent/20 blur-sm animate-float-particle"
                            style={{
                                width: Math.random() * 6 + 2 + 'px',
                                height: Math.random() * 6 + 2 + 'px',
                                top: Math.random() * 100 + '%',
                                left: Math.random() * 100 + '%',
                                animationDuration: Math.random() * 10 + 10 + 's',
                                animationDelay: Math.random() * 5 + 's'
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full pt-20">

                {/* LEFT SIDE: Content */}
                <motion.div
                    style={{ y: yLeft, opacity: opacityHero }}
                    className="flex flex-col justify-center space-y-8 order-2 lg:order-1"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 w-fit"
                    >
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-accent text-xs font-bold tracking-widest uppercase">Premium 3D Art</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight text-white flex flex-wrap gap-x-4">
                        <span className="inline-block overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5, ease: "circOut" }}
                                className="inline-block bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent"
                            >
                                Your Photos.
                            </motion.span>
                        </span>
                        <span className="inline-block overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.5, delay: 0.7, ease: "circOut" }}
                                className="inline-block text-accent italic"
                            >
                                But 3D & Awesome.
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="text-lg md:text-xl text-subtext/80 max-w-lg leading-relaxed font-light"
                    >
                        Stop scrolling. Turn that favorite memory into a real, <span className="text-white font-medium">holdable masterpiece</span>. It&apos;s like magic, but cooler.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-6 pt-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                    >
                        <Link href="/contact">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    size="lg"
                                    className="relative overflow-hidden group shadow-[0_0_20px_rgba(198,161,91,0.3)] hover:shadow-[0_0_30px_rgba(198,161,91,0.5)] transition-shadow duration-300"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Create My Mini-Me <Upload size={18} />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-accent via-white/50 to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform" />
                                </Button>
                            </motion.div>
                        </Link>
                        <Link href="/gallery">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="secondary" size="lg" className="group">
                                    <span className="flex items-center gap-2">
                                        View Gallery <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.8, duration: 1 }}
                        className="pt-8 flex items-center gap-4 text-xs tracking-wider text-subtext/60 uppercase"
                    >
                        <div className="h-[1px] w-12 bg-white/10" />
                        <span>Award-winning Artists • 15K+ Deliveries</span>
                    </motion.div>
                </motion.div>


                <div
                    className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center lg:justify-end order-1 lg:order-2 perspective-1000 px-4" // Added padding and justify-end
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => { x.set(0); y.set(0); }}
                >
                    <motion.div
                        style={{ scale: scaleRight, rotateX, rotateY, x: x, y: y }}
                        className="relative w-full h-full flex items-center justify-center will-change-transform"
                    >
                        {/* Glow Background Layer */}
                        <div className="absolute inset-0 bg-accent/5 blur-[100px] rounded-full transform scale-75 animate-pulse-glow" />

                        {/* Rotating Image Container */}
                        <div className="relative w-full max-w-[500px] aspect-[3/4] lg:aspect-square">
                            <AnimatePresence mode="popLayout">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)", x: 50 }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        filter: "blur(0px)",
                                        x: 0,
                                        y: [0, -15, 0] // Floating animation
                                    }}
                                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", x: -50 }}
                                    transition={{
                                        opacity: { duration: 0.8 },
                                        scale: { duration: 0.8 },
                                        x: { duration: 0.8, ease: "easeInOut" },
                                        filter: { duration: 0.8 },
                                        y: { repeat: Infinity, duration: 6, ease: "easeInOut" } // Persistent float
                                    }}
                                    className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5"
                                >
                                    <Image
                                        src={heroImages[currentIndex]}
                                        alt="3D Statue Character"
                                        fill
                                        className="object-cover transition-transform duration-[4000ms] ease-linear scale-110 hover:scale-100" // Subtle zoom over time
                                        priority
                                    />
                                    {/* Overlay Gradient for Depth */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                                    {/* Image Bottom Label */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="absolute bottom-6 left-6"
                                    >
                                        <p className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-1">Featured Work</p>
                                        <h3 className="text-white text-xl font-serif">Masterpiece #{currentIndex + 1}</h3>
                                    </motion.div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Progress Indicators */}
                        <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 hidden lg:flex">
                            {heroImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-1 transition-all duration-300 rounded-full ${currentIndex === idx ? "h-8 bg-accent" : "h-2 bg-white/20 hover:bg-white/50"}`}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
