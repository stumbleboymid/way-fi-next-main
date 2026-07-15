'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Bot, Zap, ShieldCheck, Terminal, Cpu, Globe, Code2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-app">
            {/* Background Ambient Animation */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
                    
                    {/* Text Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-left"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">
                                    Agentic Infrastructure v1.0
                                </span>
                            </div>
                            <div className="h-px w-12 bg-slate-200 dark:bg-white/10" />
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 text-foreground">
                            Software que <br />
                            <span className="text-slate-400 dark:text-slate-500 italic">piensa solo.</span>
                        </h1>

                        <p className="text-xl text-muted mb-12 max-w-xl leading-relaxed font-medium">
                            Construimos ecosistemas digitales que unifican campañas, agentes de WhatsApp y automatización n8n. <span className="text-foreground font-bold">Autonomía radical para tu empresa.</span>
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <button
                                onClick={() => {
                                    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="w-full sm:w-auto px-10 py-5 bg-foreground text-background font-black rounded-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group shadow-xl"
                            >
                                Probar Agente IA
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <button
                                onClick={() => {
                                    const event = new CustomEvent('open-concierge', { detail: { message: 'Hola, me gustaría agendar una auditoría técnica.' } });
                                    window.dispatchEvent(event);
                                }}
                                className="w-full sm:w-auto px-10 py-5 glass rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 font-bold border border-slate-200 dark:border-white/10"
                            >
                                Agendar Auditoría
                            </button>
                        </div>
                    </motion.div>

                    {/* Visual Core con LOGO Way-FI */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative aspect-square w-full max-w-[550px] mx-auto flex items-center justify-center">
                            
                            {/* Animated Background Rings */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="w-[450px] h-[450px] border border-dashed border-slate-200 dark:border-white/5 rounded-full opacity-50"
                                />
                                <motion.div 
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-[350px] h-[350px] border border-slate-100 dark:border-white/10 rounded-full opacity-30"
                                />
                            </div>

                            {/* El Corazón del Ecosistema: Logo animado discretamente */}
                            <div className="relative w-72 h-72 group">
                                <motion.div
                                    animate={{ 
                                        scale: [1, 1.02, 1],
                                        filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"]
                                    }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative w-full h-full z-10"
                                >
                                    <Image 
                                        src="/images/way-fi/logo.png" 
                                        alt="Way-FI Core" 
                                        fill 
                                        className="object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                                    />
                                </motion.div>
                                {/* Sutil brillo de fondo */}
                                <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-700" />
                            </div>

                            {/* Floating Metadata Blocks */}
                            <motion.div 
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-0 right-0 glass p-5 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-black/40 backdrop-blur-xl shadow-xl"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Live_Core_Status</span>
                                </div>
                                <div className="text-lg font-black text-foreground tracking-tight">ACTIVE</div>
                            </motion.div>

                            <motion.div 
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                className="absolute bottom-0 left-0 glass p-5 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-black/40 backdrop-blur-xl shadow-xl"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Cpu size={12} className="text-cyan-500" />
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Processing_Unit</span>
                                </div>
                                <div className="font-mono text-[9px] text-slate-400">
                                    {`v2.5.0_STABLE`} <br />
                                    {`ENCRYPTED_AUTH`}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
