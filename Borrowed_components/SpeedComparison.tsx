"use client";

import { motion } from "framer-motion";

export default function SpeedComparison() {
    return (
        <section className="py-24 px-6 md:py-32 bg-slate-950 text-white overflow-hidden">
            <div className="mx-auto max-w-5xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-16">
                    Speed Kills (The Competition).
                </h2>

                <div className="space-y-12">
                    {/* Old Agencies */}
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2 text-sm font-medium text-slate-400">
                            <span>Old Agencies (WordPress)</span>
                            <span>3.2s Load Time</span>
                        </div>
                        <div className="h-4 w-full rounded-full bg-slate-800 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "40%" }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="h-full rounded-full bg-red-500"
                            />
                        </div>
                    </div>

                    {/* Siteko */}
                    <div className="relative">
                        <div className="flex items-center justify-between mb-2 text-sm font-bold text-white">
                            <span className="flex items-center gap-2">
                                Siteko (Next.js) ⚡
                            </span>
                            <span className="text-green-400">0.2s Load Time</span>
                        </div>
                        <div className="h-4 w-full rounded-full bg-slate-800 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                viewport={{ once: true }}
                                className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_20px_rgba(74,222,128,0.5)]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
