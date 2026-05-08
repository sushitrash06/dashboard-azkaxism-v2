/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Shield, Zap, Globe, Palette } from 'lucide-react';
import { Button } from '../component-ui/ui/button';

export default function LandingPage({ onDashboardClick }: { onDashboardClick: () => void }) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <div className="min-h-screen bg-brand-bg relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] rounded-full opacity-10 blur-3xl animate-pulse" style={{ backgroundColor: 'var(--color-primary)' }} />
                <div className="absolute top-[60%] -right-[5%] w-[30%] h-[30%] rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'var(--color-accent)' }} />
            </div>

            {/* Nav */}
            <nav className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xl" style={{ backgroundColor: 'var(--color-primary)' }}>A</div>
                    <span className="font-bold text-xl tracking-tight">Azkaxism</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">Features</a>
                    <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">Solutions</a>
                    <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">Pricing</a>
                    <a href="#" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">About</a>
                </div>
                <Button
                    onClick={onDashboardClick}
                    className="rounded-full bg-brand-primary h-10 px-6 font-semibold shadow-lg shadow-brand-primary/20"
                >
                    Go to Dashboard
                </Button>
            </nav>

            {/* Hero */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                        <Zap size={12} />
                        Precision Engineered Admin Panels
                    </div>
                    <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.0] text-slate-900">
                        Design for the<br />
                        <span className="text-brand-primary">Next Generation.</span>
                    </h1>
                    <p className="text-lg text-slate-500 max-w-lg mb-10 leading-relaxed">
                        Azkaxism bridges the gap between complex data and elegant user experience.
                        Clean, minimal, and built for performance-driven teams.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button
                            onClick={onDashboardClick}
                            className="h-14 px-8 rounded-xl bg-brand-primary text-white font-bold flex items-center gap-2 shadow-lg shadow-brand-primary/25"
                        >
                            Get Started for Free <ArrowRight size={18} />
                        </Button>
                        <Button variant="outline" className="h-14 px-8 rounded-xl border-slate-200 text-slate-900 font-bold">
                            Watch Demo
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="aspect-[4/3] bg-brand-surface rounded-[40px] shadow-2xl border border-black/5 p-4 overflow-hidden relative group">
                        {/* Mock Dashboard Preview */}
                        <div className="w-full h-full bg-slate-50 rounded-[24px] border border-black/5 flex overflow-hidden">
                            <div className="w-16 h-full border-r border-black/5 bg-white flex flex-col items-center py-6 gap-6">
                                <div className="w-8 h-8 rounded-lg bg-brand-primary/20" />
                                <div className="w-8 h-8 rounded-lg bg-slate-100" />
                                <div className="w-8 h-8 rounded-lg bg-slate-100" />
                                <div className="w-8 h-8 rounded-lg bg-slate-100" />
                            </div>
                            <div className="flex-1 p-6 flex flex-col gap-6">
                                <div className="flex justify-between items-center">
                                    <div className="h-6 w-32 bg-slate-200 rounded-full" />
                                    <div className="h-8 w-8 bg-slate-200 rounded-full" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="aspect-video bg-white rounded-2xl border border-black/5 shadow-sm p-4 flex flex-col justify-end">
                                        <div className="h-2 w-1/2 bg-slate-100 rounded-full mb-2" />
                                        <div className="h-4 w-3/4 bg-brand-primary/30 rounded-full" />
                                    </div>
                                    <div className="aspect-video bg-white rounded-2xl border border-black/5 shadow-sm p-4 flex flex-col justify-end">
                                        <div className="h-2 w-1/2 bg-slate-100 rounded-full mb-2" />
                                        <div className="h-4 w-3/4 bg-slate-200 rounded-full" />
                                    </div>
                                </div>
                                <div className="flex-1 bg-white rounded-2xl border border-black/5 shadow-sm p-4">
                                    <div className="w-full h-4 bg-slate-100 rounded-full mb-4" />
                                    <div className="flex items-end gap-2 h-24">
                                        <div className="flex-1 bg-brand-primary/40 rounded-t-lg h-1/2" />
                                        <div className="flex-1 bg-brand-primary/40 rounded-t-lg h-3/4" />
                                        <div className="flex-1 bg-brand-primary rounded-t-lg h-full" />
                                        <div className="flex-1 bg-brand-primary/40 rounded-t-lg h-2/3" />
                                        <div className="flex-1 bg-brand-primary/40 rounded-t-lg h-1/2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative UI elements floating */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-white p-4 rounded-3xl shadow-xl border border-black/5 flex items-center gap-3"
                        >
                            <div className="p-2 rounded-full bg-green-100 text-green-600"><Zap size={16} /></div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 capitalize">Efficiency</p>
                                <p className="text-sm font-bold">+24.8%</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section className="bg-white py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold mb-4">Precision-engineered components.</h2>
                        <p className="text-lg opacity-60 max-w-2xl mx-auto">
                            Everything you need to build world-class interfaces. Fast, reliable, and incredibly flexible.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: <Zap />, title: "Hyper-fast", desc: "Optimized for speed and minimal bundle size. React 19 ready." },
                            { icon: <Shield />, title: "Secure", desc: "Built with security best practices to keep your data safe." },
                            { icon: <Smartphone />, title: "Mobile first", desc: "Responsive by default. Works flawlessly on any device." },
                            { icon: <Palette />, title: "Themable", desc: "Switch color palettes instantly with our built-in engine." },
                            { icon: <Globe />, title: "Global CDN", desc: "Serve your assets from anywhere in the world in milliseconds." },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                className="p-8 rounded-[32px] border border-black/5 hover:border-brand-primary/20 transition-all hover:bg-brand-primary/[0.02] group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                                <p className="opacity-60 leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-brand-surface py-20 border-t border-black/5">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: 'var(--color-primary)' }}>A</div>
                            <span className="font-bold text-lg tracking-tight">Azkaxism</span>
                        </div>
                        <p className="text-sm opacity-50 max-w-sm mb-6">
                            Crafting experiences that bridge your application's logic and user's heartbeat. Azkaxism is the ultimate template for modern startups.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Product</h4>
                        <ul className="space-y-4 opacity-50 text-sm">
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Dashboard</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">API Docs</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Pricing</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6">Company</h4>
                        <ul className="space-y-4 opacity-50 text-sm">
                            <li><a href="#" className="hover:text-brand-primary transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-brand-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">© 2026 Azkaxism Inc. All rights reserved.</p>
                    <div className="flex gap-8 text-[10px] opacity-40 uppercase tracking-widest font-bold">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
