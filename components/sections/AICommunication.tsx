"use client";

import { motion } from "framer-motion";
import { Mic, MessageSquare, Bot } from "lucide-react";

export function AICommunication() {
    return (
        <section id="ai-communication" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-aurora-purple/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-sm font-bold tracking-widest text-aurora-cyan uppercase mb-4">
                                The Voice
                            </h2>
                            <h3 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                                AI That Speaks <br />
                                <span className="text-slate-400">Like a Human.</span>
                            </h3>
                            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                                Meet the receptionist that never calls in sick. While you're focused on high value work, your AI agent handles the frontline—answering calls, qualifying leads, and booking real appointments directly into your calendar, 24/7.
                            </p>

                            <div className="space-y-6 mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-white/10 rounded-full"><Mic className="w-5 h-5 text-aurora-pink" /></div>
                                    <div>
                                        <h4 className="font-bold">Human like Voice Synthesis</h4>
                                        <p className="text-sm text-slate-400">Indistinguishable from a real person.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-white/10 rounded-full"><MessageSquare className="w-5 h-5 text-aurora-cyan" /></div>
                                    <div>
                                        <h4 className="font-bold">Instant SMS Follow up</h4>
                                        <p className="text-sm text-slate-400">Automatically text callers after they hang up.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Testimonial */}
                            <blockquote className="bg-white/5 p-6 rounded-2xl border border-white/10 relative backdrop-blur-sm">
                                <p className="text-slate-300 italic mb-4">
                                    "Worried an AI receptionist would sound robotic, but it’s seamless. It answers every call, qualifies the lead, and books them in while I sleep. We haven't missed a single client in 3 months."
                                </p>
                                <footer className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-700" />
                                    <div>
                                        <div className="font-bold text-white">Sarah Jenkins</div>
                                        <div className="text-xs text-slate-400 uppercase tracking-wider">Owner of Coastal Dental</div>
                                    </div>
                                </footer>
                            </blockquote>
                        </motion.div>
                    </div>

                    <div className="flex-1 w-full relative">
                        <div className="relative z-10 bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl">
                            {/* Incoming Call Header */}
                            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-aurora-cyan/20 flex items-center justify-center text-aurora-cyan">
                                        <Bot className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm text-white">Incoming Call</div>
                                        <div className="text-xs text-slate-400">Potential Client • 04:32 AM</div>
                                    </div>
                                </div>
                                <div className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full animate-pulse border border-green-500/20">
                                    Active
                                </div>
                            </div>

                            {/* Waveform Visualization */}
                            <div className="flex items-center justify-center gap-1 h-24 mb-8">
                                {[...Array(20)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: [10, 40, 10] }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 1.5,
                                            ease: "easeInOut",
                                            delay: i * 0.05
                                        }}
                                        className="w-2 bg-gradient-to-t from-aurora-purple to-aurora-cyan rounded-full opacity-80 shadow-lg shadow-aurora-cyan/20"
                                    />
                                ))}
                            </div>

                            {/* Transcription */}
                            <div className="space-y-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="p-4 bg-slate-700/50 rounded-2xl rounded-tl-none border border-white/5"
                                >
                                    <p className="text-sm text-slate-300">
                                        Hi, I was looking for a quote on a commercial fit out. Are you guys open?
                                    </p>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="p-4 bg-aurora-purple/10 rounded-2xl rounded-tr-none ml-8 border border-aurora-purple/20"
                                >
                                    <p className="text-sm text-white font-medium">
                                        Absolutely. I can book a site inspection for you right now. Does Tuesday at 10am work?
                                    </p>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.4 }}
                                    className="p-4 bg-slate-700/50 rounded-2xl rounded-tl-none border border-white/5"
                                >
                                    <p className="text-sm text-slate-300">
                                        Yes that works, perfect.
                                    </p>
                                </motion.div>
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-10 -left-10 w-20 h-20 bg-aurora-pink/20 rounded-full blur-2xl animate-pulse" />
                    </div>
                </div>
            </div>
        </section>
    );
}
