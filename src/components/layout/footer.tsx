import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-3xl font-serif font-bold tracking-widest text-white mb-6 block">
                            3D_ITEM
                        </Link>
                        <p className="text-subtext max-w-sm mb-8 leading-relaxed">
                            Immortalizing your most cherished memories in exquisite, handcrafted 3D detail. The ultimate luxury keepsake.
                        </p>
                        <div className="flex space-x-6">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="text-subtext hover:text-accent transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6">Explore</h4>
                        <ul className="space-y-4">
                            {["Gallery", "Process", "Pricing", "FAQ"].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase()}`} className="text-subtext hover:text-accent transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6">Contact</h4>
                        <ul className="space-y-4 text-subtext">
                            <li>+91 8607707006</li>
                            <li>support@3ditem.com</li>
                            <li>Mumbai, India</li>
                        </ul>
                        <a
                            href="https://wa.me/918607707006"
                            target="_blank"
                            className="inline-block mt-6 text-accent border-b border-accent/30 pb-1 hover:border-accent transition-colors"
                        >
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-subtext/60">
                    <p>© {new Date().getFullYear()} 3d_item. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
