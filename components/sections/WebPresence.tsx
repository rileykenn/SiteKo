"use client";

import { motion } from "framer-motion";
import { Code, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WebPresence() {
    return (
        <section id="web-presence" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Content */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-sm font-bold tracking-widest text-aurora-pink uppercase mb-4">
                                The Face
                            </h2>
                            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                                Web Engineering. <br />
                                <span className="text-slate-400">Not just design.</span>
                            </h3>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Most agencies rely on slow, generic WordPress templates or cheap outsourcing. We don't. We engineer elite digital assets using the same enterprise-grade technology as Facebook, Airbnb, and Uber.
                                <br /><br />
                                Your website is your brand's first impression. If it lags, you lose credibility. We use Next.js and React to deliver instant speeds and stunning visuals that demand attention. Clean, optimized code means superior SEO rankings—capturing more traffic and converting visitors into high-value clients who take your business seriously.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-aurora-purple/10 rounded-xl text-aurora-purple">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Instant Load</h4>
                                        <p className="text-sm text-slate-500">Sub 100ms interactions</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-aurora-cyan/10 rounded-xl text-aurora-cyan">
                                        <Globe className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Global CDN</h4>
                                        <p className="text-sm text-slate-500">Edge network delivery</p>
                                    </div>
                                </div>
                            </div>

                            {/* Testimonial */}
                            <blockquote className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative">
                                <p className="text-slate-700 italic mb-4">
                                    "Siteko didn't just build a website; they engineered a high-performance asset. It loads instantly and looks incredible. Since launching, our tender bid acceptance rate has jumped 40%."
                                </p>
                                <footer className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-200" /> {/* Placeholder avatar */}
                                    <div>
                                        <div className="font-bold text-slate-900">Michael Stevens</div>
                                        <div className="text-xs text-slate-500 uppercase tracking-wider">Director at Apex Civil</div>
                                    </div>
                                </footer>
                            </blockquote>
                        </motion.div>
                    </div>

                    {/* Visuals */}
                    {/* Visuals */}
                    <div className="flex-1 hidden md:block space-y-8">
                        {/* Code Editor Window */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 -rotate-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 opacity-10 blur-2xl" />
                            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                                <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/50 px-4 py-3">
                                    <div className="h-3 w-3 rounded-full bg-red-400" />
                                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                                    <div className="ml-auto text-xs text-slate-400 font-mono">Performance.tsx</div>
                                </div>
                                <div className="p-6 space-y-4 font-mono text-sm">
                                    <div className="flex">
                                        <span className="text-purple-600">import</span>
                                        <span className="mx-2 text-slate-900">{"{ motion }"}</span>
                                        <span className="text-purple-600">from</span>
                                        <span className="mx-2 text-green-600">'framer-motion'</span>
                                    </div>
                                    <div className="pl-4 border-l-2 border-slate-100">
                                        <div className="text-slate-400">{"// Server Component"}</div>
                                        <div>
                                            <span className="text-blue-600">const</span>{" "}
                                            <span className="text-yellow-600">Siteko</span>{" "}
                                            <span className="text-slate-600">=</span>{" "}
                                            <span className="text-blue-600">async</span>{" "}
                                            <span className="text-slate-900">()</span>{" "}
                                            <span className="text-blue-600">=&gt;</span>{" "}
                                            <span className="text-slate-900">{"{"}</span>
                                        </div>
                                        <div className="pl-4">
                                            <span className="text-blue-600">return</span>{" "}
                                            <span className="text-green-600">&lt;Performance /&gt;</span>
                                        </div>
                                        <div>{"}"}</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Speed Comparison */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl relative overflow-hidden"
                        >
                            <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                                Real World Performance
                            </h4>

                            <div className="space-y-6">
                                {/* Competitor */}
                                <div>
                                    <div className="flex items-center justify-between mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                        <span>Standard Agency</span>
                                        <span>3.2s Load</span>
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "80%" }}
                                            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                                            viewport={{ once: true }}
                                            className="h-full rounded-full bg-red-400/80"
                                        />
                                    </div>
                                </div>

                                {/* Siteko */}
                                <div>
                                    <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-900 uppercase tracking-wide">
                                        <span className="flex items-center gap-2">
                                            Siteko Architecture
                                        </span>
                                        <span className="text-green-600">0.1s Load</span>
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "15%" }}
                                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
                                            viewport={{ once: true }}
                                            className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_15px_rgba(74,222,128,0.4)]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
