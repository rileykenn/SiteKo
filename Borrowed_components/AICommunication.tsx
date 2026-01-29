"use client"

import { motion } from "framer-motion"
import { Phone, MessageSquare, Mic, User } from "lucide-react"

export default function AICommunication() {
    return (
        <section className="relative w-full py-32 overflow-hidden bg-neutral-50/50">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Visual - AI Interface */}
                    <div className="order-2 lg:order-1 relative">

                        {/* Main Interface Card */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10 glass-panel rounded-3xl p-8 border border-white/40 shadow-xl bg-white/80"
                        >

                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 border-b border-neutral-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[var(--aurora-3)]/20 flex items-center justify-center text-[var(--aurora-3)]">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm">Incoming Call</div>
                                        <div className="text-xs text-neutral-400">Potential Client • 04:32 AM</div>
                                    </div>
                                </div>
                                <div className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full animate-pulse">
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
                                        className="w-2 bg-gradient-to-t from-[var(--aurora-1)] to-[var(--aurora-3)] rounded-full opacity-80"
                                    />
                                ))}
                            </div>

                            {/* Transcription */}
                            <div className="space-y-3">
                                <div className="p-4 bg-neutral-50 rounded-2xl rounded-tl-none">
                                    <p className="text-sm text-neutral-600">
                                        "Hi, I was looking for a quote on a commercial fit-out. Are you guys open?"
                                    </p>
                                </div>
                                <div className="p-4 bg-[var(--aurora-3)]/10 rounded-2xl rounded-tr-none ml-8">
                                    <p className="text-sm text-neutral-800 font-medium">
                                        "Absolutely. I can book a site inspection for you right now. Does Tuesday at 10am work?"
                                    </p>
                                </div>
                            </div>

                        </motion.div>

                        {/* Decoration */}
                        <div className="absolute -top-10 -left-10 w-72 h-72 bg-[var(--aurora-3)]/30 rounded-full blur-[80px] -z-10" />
                        <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-[var(--aurora-2)]/30 rounded-full blur-[80px] -z-10" />

                    </div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="flex items-center gap-2 mb-6 text-[var(--aurora-2)] font-medium">
                            <span className="p-1 rounded-md bg-[var(--aurora-2)]/10">
                                <Mic className="w-5 h-5" />
                            </span>
                            <span>AI & Communication</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-950 mb-6 leading-[1.1]">
                            The Receptionist <br />
                            <span className="text-neutral-400">That Never Sleeps.</span>
                        </h2>

                        <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                            Missed calls are missed revenue. Our AI Voice Agents answer calls, qualify leads, and book appointments 24/7. It sounds human, acts professional, and works while you sleep.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                                <Phone className="w-6 h-6 text-[var(--aurora-2)] mb-3" />
                                <div className="font-semibold text-neutral-900 mb-1">Human-Like Voice</div>
                                <p className="text-sm text-neutral-500">Indistinguishable latency and tone.</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                                <MessageSquare className="w-6 h-6 text-[var(--aurora-3)] mb-3" />
                                <div className="font-semibold text-neutral-900 mb-1">Instant Booking</div>
                                <p className="text-sm text-neutral-500">Syncs directly to your calendar.</p>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    )
}
