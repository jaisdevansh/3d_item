import { ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export default function GlassCard({ children, className, hoverEffect = true }: GlassCardProps) {
    return (
        <div
            className={clsx(
                "bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl relative overflow-hidden transition-all duration-500",
                hoverEffect && "hover:border-accent/30 hover:shadow-[0_0_30px_rgba(198,161,91,0.1)] group",
                className
            )}
        >
            {/* Glow gradient effect */}
            <div className="absolute -inset-[100px] bg-accent/20 blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
