"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="py-32 relative overflow-hidden bg-secondary">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
                        Turn Your Memory <br />
                        <span className="text-accent italic">Into Reality.</span>
                    </h2>

                    <p className="text-xl text-subtext max-w-2xl mx-auto mb-12">
                        Experience the magic of seeing your favorite photos come to life in stunning 3D.
                        Start your journey today with India&apos;s premier 3D miniature brand.
                    </p>


                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <a href="https://wa.me/918607707006" target="_blank">
                            <Button size="lg" className="bg-[#25D366] text-white hover:bg-[#128C7E] border-none" icon={<MessageCircle size={20} />}>
                                Order on WhatsApp
                            </Button>
                        </a>
                        <Button variant="outline" size="lg">
                            View Pricing
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-[10%] w-16 h-16 border border-accent/20 rounded-lg rotate-12 opacity-30"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-[10%] w-24 h-24 border border-white/10 rounded-full opacity-20"
            />
        </section>
    );
}
