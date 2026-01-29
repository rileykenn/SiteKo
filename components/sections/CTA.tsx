"use client";

import { motion } from "framer-motion";
import { InlineWidget } from "react-calendly";

export function CTA() {
    return (
        <section id="book-call" className="py-32 relative overflow-hidden flex items-center justify-center">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-aurora-purple/5 to-aurora-cyan/5 -z-10" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-t from-aurora-pink/20 to-transparent rounded-full blur-[100px] -z-10 pointer-events-none" />

            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-left"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900 mb-8">
                            Ready to build the <br />
                            <span className="text-gradient">future?</span>
                        </h2>
                        <p className="text-xl text-slate-600 mb-10 max-w-xl">
                            Stop competing. Start dominating. Schedule your strategy session today and let's engineer your growth.
                        </p>
                    </motion.div>

                    {/* Right: Calendly Widget */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full h-[700px] rounded-2xl overflow-hidden bg-white shadow-2xl border border-slate-100"
                    >
                        <InlineWidget
                            url="https://calendly.com/sitekomanagement/30min"
                            styles={{ height: '100%', width: '100%' }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
