"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    icon?: ReactNode;
}


export default function Button({
    children,
    variant = "primary",
    size = "md",
    className,
    icon,
    ...props
}: ButtonProps) {
    const baseStyles = "relative overflow-hidden rounded-full font-medium tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3";

    const variants = {
        primary: "bg-accent text-black hover:bg-white hover:text-black",
        secondary: "bg-secondary text-white border border-white/10 hover:border-accent/50 hover:text-accent",
        outline: "bg-transparent border border-accent text-accent hover:bg-accent hover:text-black",
    };

    const sizes = {
        sm: "text-[10px] px-4 py-2",
        md: "text-xs px-8 py-4",
        lg: "text-sm px-10 py-5",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={clsx(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {icon && <span className="text-current">{icon}</span>}
            </span>
            {variant === 'primary' ? (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            ) : null}
        </motion.button>
    );
}

