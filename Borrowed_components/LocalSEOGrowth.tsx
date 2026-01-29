"use client"

import { motion } from "framer-motion"
import { MapPin, TrendingUp, Search, Star } from "lucide-react"

export default function LocalSEOGrowth() {
    return (
        <section className="relative w-full py-32 overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Visual - Map Dominance */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, y: 50, rotate: -5 }}
                            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10 glass-panel rounded-3xl p-6 border border-white/40 shadow-xl bg-white/80"
                        >
                            {/* Fake Google Search Bar */}
                            <div className="flex items-center gap-3 p-3 bg-white rounded-full shadow-sm border border-neutral-100 mb-6">
                                <Search className="w-4 h-4 text-neutral-400 ml-2" />
                                <span className="text-sm text-neutral-400">best roofing company sydney</span>
                            </div>

                            {/* Map UI */}
                            <div className="relative h-64 bg-neutral-100 rounded-2xl overflow-hidden mb-6 flex items-center justify-center group">
                                {/* Map Grid Pattern */}
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

                                {/* Competitor Pins */}
                                <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-neutral-300 flex items-center justify-center opacity-50"><MapPin className="w-4 h-4 text-white" /></div>
                                <div className="absolute bottom-10 right-20 w-8 h-8 rounded-full bg-neutral-300 flex items-center justify-center opacity-50"><MapPin className="w-4 h-4 text-white" /></div>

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
                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[var(--aurora-3)] to-[var(--aurora-1)] rounded-2xl text-white">
                                <div>
                                    <div className="text-xs opacity-80 mb-1">Monthly Organic Traffic</div>
                                    <div className="text-2xl font-bold flex items-center gap-2">
                                        +428%
                                        <TrendingUp className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                    <Star className="w-6 h-6 fill-current text-yellow-300" />
                                </div>
                            </div>

                        </motion.div>

                        {/* Background Blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[var(--aurora-3)]/20 rounded-full blur-[80px] -z-10" />
                    </div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-2 mb-6 text-[var(--aurora-3)] font-medium">
                            <span className="p-1 rounded-md bg-[var(--aurora-3)]/10">
                                <MapPin className="w-5 h-5" />
                            </span>
                            <span>Local SEO & Growth</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-950 mb-6 leading-[1.1]">
                            Capture The <br />
                            <span className="text-neutral-400">Local Market.</span>
                        </h2>

                        <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                            When customers search for your services, who do they find? We optimize your Google Profile to ensure you rank #1. Stop chasing leads—let them find you.
                        </p>

                        <blockquote className="border-l-4 border-[var(--aurora-3)] pl-6 italic text-neutral-600">
                            "Siteko optimized my Google Profile, and within 30 days I was ranking #1 locally. Now, I don't chase leads—they call me."
                            <footer className="mt-2 text-sm font-semibold text-neutral-900 not-italic">
                                — Dave O’Connor, O’Connor Roofing
                            </footer>
                        </blockquote>

                    </motion.div>

                </div>
            </div>
        </section>
    )
}
