'use client';

import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Terminal, Gamepad2, Layers } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-4 px-6' : 'py-8 px-10'}`}>
            <div className={`container mx-auto glass rounded-[32px] border-slate-200/50 dark:border-white/5 px-8 py-3 flex items-center justify-between transition-all ${scrolled ? 'bg-white/80 dark:bg-slate-950/80 shadow-lg' : 'bg-transparent'}`}>
                <div className="flex items-center gap-10">
                    <Link href="/" className="relative flex items-center gap-4 group">
                        <div className="relative w-10 h-10">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-cyan-500/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                            <Image
                                src="/images/way-fi/logo.png"
                                alt="Way-FI Icon"
                                fill
                                className="object-contain group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="relative w-28 h-8">
                            <Image
                                src="/images/way-fi/wayfi.png"
                                alt="WAY-FI"
                                fill
                                className="object-contain dark:invert transition-all"
                            />
                        </div>
                    </Link>

                    <div className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                        <Link href="#demo" className="hover:text-cyan-500 transition-colors">Infraestructura</Link>
                        <Link href="#agentes" className="hover:text-cyan-500 transition-colors">Agentes</Link>
                        <Link href="#proyectos" className="hover:text-cyan-500 transition-colors">Casos</Link>
                        <Link href="#sandbox" className="hover:text-cyan-500 transition-colors">Sandbox</Link>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button className="hidden sm:flex items-center gap-2 text-slate-400 hover:text-purple-500 transition-colors group">
                        <Layers size={16} className="group-hover:rotate-180 transition-transform" />
                        <span className="text-[9px] font-black uppercase tracking-widest">Stack_v.1</span>
                    </button>
                    
                    <div className="h-4 w-px bg-slate-200 dark:bg-white/10 hidden sm:block" />

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-concierge', { detail: { message: 'Hola, me gustaría agendar una auditoría técnica.' } }))}
                            className="px-6 py-2.5 bg-foreground text-background rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500 hover:text-white transition-all shadow-xl"
                        >
                            Auditoría
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
