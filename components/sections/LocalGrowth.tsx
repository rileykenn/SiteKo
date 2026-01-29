"use client";

import { motion } from "framer-motion";
import { MapPin, TrendingUp, Search, Star } from "lucide-react";

export function LocalGrowth() {
    return (
        <section id="local-growth" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Content (Now on Left) */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-sm font-bold tracking-widest text-aurora-purple uppercase mb-4">
                                The Traffic
                            </h2>
                            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                                Local Domination. <br />
                                <span className="text-slate-400">Rank #1 on Maps.</span>
                            </h3>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Visibility is currency. We optimize your Google Business Profile and local SEO structure to ensure that when customers search, they find you first.
                            </p>

                            <div className="inline-grid grid-cols-2 gap-8 mb-10 w-full">
                                <div className="bg-slate-50 p-6 rounded-2xl">
                                    <h4 className="text-4xl font-bold text-aurora-blue mb-2">+400%</h4>
                                    <p className="text-sm text-slate-500 font-medium">Average Traffic Increase</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-2xl">
                                    <h4 className="text-4xl font-bold text-aurora-pink mb-2">#1</h4>
                                    <p className="text-sm text-slate-500 font-medium">Rank in 30 Days</p>
                                </div>
                            </div>

                            {/* Testimonial */}
                            <blockquote className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative">
                                <p className="text-slate-700 italic mb-4">
                                    "Wasted money on ads. Siteko optimized my Google Profile, and within 30 days I was ranking #1 locally. Now, I don't chase leads—they call me."
                                </p>
                                <footer className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-200" />
                                    <div>
                                        <div className="font-bold text-slate-900">Dave O’Connor</div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider">O’Connor Roofing</div>
                                    </div>
                                </footer>
                            </blockquote>
                        </motion.div>
                    </div>

                    {/* Visuals (Now on Right) */}
                    <div className="flex-1 w-full flex justify-center">
                        <div className="relative w-full max-w-lg">
                            <motion.div
                                initial={{ opacity: 0, y: 50, rotate: -5 }}
                                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative z-10 glass-panel rounded-3xl p-6 border border-slate-200 shadow-xl bg-white"
                            >
                                {/* Fake Google Search Bar */}
                                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-full shadow-sm border border-slate-200 mb-6">
                                    <Search className="w-4 h-4 text-slate-400 ml-2" />
                                    <span className="text-sm text-slate-500">best roofing company sydney</span>
                                </div>

                                {/* Map UI */}
                                <div className="relative h-64 bg-slate-100 rounded-2xl overflow-hidden mb-6 flex items-center justify-center group border border-slate-200">
                                    {/* Map Grid Pattern */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

                                    {/* Competitor Pins */}
                                    <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center opacity-50"><MapPin className="w-4 h-4 text-white" /></div>
                                    <div className="absolute bottom-10 right-20 w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center opacity-50"><MapPin className="w-4 h-4 text-white" /></div>

                                    {/* Hero Pin */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: 0.4, type: "spring" }}
                                        className="relative z-10 flex flex-col items-center"
                                    >
                                        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg mb-2 whitespace-nowrap">
                                            #1 Ranking
                                        </div>
                                        <MapPin className="w-10 h-10 text-red-500 drop-shadow-lg fill-current" />
                                    </motion.div>

                                    {/* Radar Effect */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-red-500/10 rounded-full animate-ping" />
                                </div>

                                {/* Stat Card */}
                                <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl text-white shadow-lg">
                                    <div>
                                        <div className="text-xs opacity-80 mb-1 text-slate-400">Monthly Organic Traffic</div>
                                        <div className="text-2xl font-bold flex items-center gap-2">
                                            +428%
                                            <TrendingUp className="w-5 h-5 text-green-400" />
                                        </div>
                                    </div>
                                    <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/10">
                                        <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Background Blob */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-aurora-purple/10 rounded-full blur-[80px] -z-10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
