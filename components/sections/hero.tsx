"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Aurora */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-aurora-purple/30 rounded-full blur-[100px] animate-blob" />
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[400px] h-[400px] bg-aurora-cyan/30 rounded-full blur-[100px] animate-blob animation-delay-2000" />
                <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-aurora-pink/30 rounded-full blur-[100px] animate-blob animation-delay-4000" />
            </div>

            <div className="container relative z-10 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/40 shadow-sm mb-8"
                >
                    <Sparkles className="w-4 h-4 text-aurora-purple" />
                    <span className="text-sm font-medium text-slate-800">
                        Accepting New Clients for 2026
                    </span>
                </motion.div>

                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-slate-900 mb-8 leading-[1.1]">
                    <motion.span
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="block"
                    >
                        We Are
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="block text-gradient"
                    >
                        Siteko.
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-12 font-light"
                >
                    Australia’s #1 Technology & Growth Agency. <br className="hidden md:block" />
                    We engineer digital dominance.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button
                        size="lg"
                        className="group"
                        onClick={() => document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Book Strategy Call
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        onClick={() => document.getElementById('web-presence')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Our Work
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
