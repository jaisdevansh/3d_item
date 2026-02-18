"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, MessageCircle, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import GlassCard from "@/components/ui/glass-card";
import Image from "next/image";


export default function ContactPage() {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFiles(Array.from(e.dataTransfer.files));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // In a real app, you'd handle the form submission here
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-background">
            <div className="container mx-auto px-6">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Create Your Custom 3D Statue</h1>
                    <p className="text-subtext max-w-2xl mx-auto">
                        Upload your favorite photo and our artists will transform it into a hyper-realistic 3D masterpiece.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Form & Upload */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {isSubmitted ? (
                            <GlassCard className="h-full flex flex-col items-center justify-center text-center py-20">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-black mb-6"
                                >
                                    <CheckCircle2 size={40} />
                                </motion.div>
                                <h2 className="text-3xl font-serif font-bold text-white mb-4">Request Received!</h2>
                                <p className="text-subtext mb-8">
                                    Thank you for reaching out. Our team will review your photo and contact you on WhatsApp shortly.
                                </p>
                                <Button onClick={() => setIsSubmitted(false)}>Send Another Request</Button>
                            </GlassCard>
                        ) : (
                            <GlassCard className="space-y-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase tracking-widest text-accent font-bold">Your Name</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="John Doe"
                                                className="w-full bg-secondary border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase tracking-widest text-accent font-bold">Phone / WhatsApp</label>
                                            <input
                                                type="tel"
                                                required
                                                placeholder="+91 8607707006"
                                                className="w-full bg-secondary border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-accent font-bold">Upload Your Photo</label>
                                        <div
                                            onDragEnter={handleDrag}
                                            onDragLeave={handleDrag}
                                            onDragOver={handleDrag}
                                            onDrop={handleDrop}
                                            className={`relative border-2 border-dashed rounded-2xl p-10 transition-all duration-300 flex flex-col items-center justify-center gap-4 ${dragActive ? "border-accent bg-accent/5" : "border-white/10 hover:border-white/20"
                                                }`}
                                        >
                                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                                <Upload size={24} />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-white font-medium">Click to upload or drag and drop</p>
                                                <p className="text-xs text-subtext mt-1">PNG, JPG or JPEG (Max. 10MB)</p>
                                            </div>
                                            {files.length > 0 && (
                                                <div className="mt-4 p-2 bg-accent/20 rounded-lg text-xs text-accent font-bold uppercase tracking-widest">
                                                    {files[0].name} selected
                                                </div>
                                            )}
                                            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-widest text-accent font-bold">Message (Optional)</label>
                                        <textarea
                                            rows={4}
                                            placeholder="Any specific details you want us to focus on?"
                                            className="w-full bg-secondary border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                                        ></textarea>
                                    </div>

                                    <Button type="submit" className="w-full" icon={<Send size={18} />}>
                                        Send My Quote
                                    </Button>
                                </form>
                            </GlassCard>
                        )}
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col justify-between"
                    >
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-white mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-full bg-secondary border border-white/5 flex items-center justify-center text-accent">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-subtext">Phone</p>
                                            <p className="text-white font-bold">+91 8607707006</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-full bg-secondary border border-white/5 flex items-center justify-center text-accent">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-subtext">Email</p>
                                            <p className="text-white font-bold">hello@3ditem.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#25D366]/20 to-transparent border border-[#25D366]/20">
                                <h3 className="text-xl font-serif font-bold text-white mb-4 flex items-center gap-3">
                                    <MessageCircle className="text-[#25D366]" />
                                    WhatsApp Direct
                                </h3>
                                <p className="text-subtext mb-6">
                                    Skip the form? Chat with our experts directly on WhatsApp for instant pricing and consultation.
                                </p>
                                <a href="https://wa.me/918607707006" target="_blank">
                                    <Button className="bg-[#25D366] text-white hover:bg-[#128C7E] border-none">
                                        Chat on WhatsApp
                                    </Button>
                                </a>
                            </div>
                        </div>

                        {/* Final CTA Visual */}
                        <div className="hidden lg:block relative mt-12 aspect-video rounded-3xl overflow-hidden bg-secondary border border-white/5">
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                            <div className="absolute bottom-8 left-8 z-20">
                                <p className="text-accent text-[10px] uppercase tracking-widest font-bold mb-2">Available Pan India</p>
                                <h4 className="text-white font-bold text-xl">Trusted by customers nationwide.</h4>
                            </div>
                            <div className="absolute inset-0 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                                <Image src="/hero-1.jpg" alt="statue" fill className="object-cover" />
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <motion.a
                href="https://wa.me/918607707006"
                target="_blank"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="fixed bottom-8 right-8 z-[999] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl shadow-[#25D366]/40 hover:scale-110 transition-transform active:scale-95"
            >
                <MessageCircle size={32} />
            </motion.a>
        </div>
    );
}
