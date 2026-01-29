"use client";

import { motion } from "framer-motion";
import { Code, Zap, Globe } from "lucide-react";

export default function WebFeature() {
    return (
        <section id="web" className="py-24 px-6 md:py-32 bg-white">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                            <Code className="mr-2 h-3 w-3" />
                            Web Engineering
                        </div>
                        <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                            Stunning High-Performance Engineering.
                        </h2>
                        <p className="mt-6 text-lg leading-relaxed text-slate-500">
                            We don't use templates. We build custom Next.js & React
                            architectures that load instantly. This is the difference between
                            a toy and a tool.
                        </p>

                        <div className="mt-8 flex gap-4">
                            {["Next.js 15", "React 19", "99/100 Speed"].map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-lg bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-900/5"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visual Side */}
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
                </div>
            </div>
        </section>
    );
}
