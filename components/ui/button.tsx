"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "aurora" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "aurora", size = "md", children, ...props }, ref) => {
        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-aurora-purple/50 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                    {
                        // Variants
                        "bg-gradient-to-r from-aurora-purple via-aurora-pink to-aurora-cyan text-white shadow-lg shadow-aurora-purple/25 hover:shadow-xl hover:shadow-aurora-pink/30 border-none":
                            variant === "aurora",
                        "border border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white/80 text-slate-900":
                            variant === "outline",
                        "hover:bg-slate-100 text-slate-700": variant === "ghost",
                        // Sizes
                        "h-9 px-4 text-sm": size === "sm",
                        "h-12 px-8 text-base": size === "md",
                        "h-14 px-10 text-lg": size === "lg",
                    },
                    className
                )}
                {...props}
            >
                {variant === "aurora" && (
                    <motion.div
                        className="absolute inset-0 rounded-full bg-white opacity-0 mix-blend-overlay"
                        whileHover={{ opacity: 0.2 }}
                        transition={{ duration: 0.2 }}
                    />
                )}
                {children}
            </motion.button>
        );
    }
);
Button.displayName = "Button";

export { Button };
