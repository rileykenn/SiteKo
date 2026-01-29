"use client";

import { motion } from "framer-motion";
import { MapPin, TrendingUp, Search } from "lucide-react";

const SectionSEO = () => {
    return (
        <section className="py-24 md:py-32 bg-white relative">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-bold tracking-widest text-green-600 uppercase mb-4"
                    >
                        Local SEO & Growth
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold tracking-tighter text-neutral-900 mb-6"
                    >
                        Dominate Your <br />
                        Local Market.
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-neutral-600"
                    >
                        Ranking #1 on Google Maps isn't luck—it's engineering. We optimize your profile, build authority, and ensure that when customers search, they find <i>you</i>.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: MapPin, title: "Google Maps Supremacy", desc: "Rank #1 in the 'Local Pack' for high-intent keywords." },
                        { icon: TrendingUp, title: "Revenue-Driven Analytics", desc: "We track calls and bookings, not just 'clicks'." },
                        { icon: Search, title: "High-Intent Traffic", desc: "Capture customers exactly when they are ready to buy." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="p-8 rounded-3xl bg-neutral-50 border border-neutral-100 hover:shadow-lg hover:border-green-200 transition-all duration-300 group"
                        >
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                                <item.icon className="w-7 h-7 text-green-600" />
                            </div>
                            <h4 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h4>
                            <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SectionSEO;
