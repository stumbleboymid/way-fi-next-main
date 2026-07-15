'use client';

import { motion } from 'framer-motion';
import { Megaphone, MessageSquare, Workflow, ArrowRight, Zap, Target, Cpu, UserCheck, TrendingUp, Clock } from 'lucide-react';

const pipeline = [
    {
        icon: <Target className="w-8 h-8 text-cyan-500" />,
        step: "Fase 01",
        title: "Atraemos a tus Clientes",
        description: "Creamos anuncios inteligentes que encuentran exactamente a quien busca lo que tú vendes. Sin desperdicio de presupuesto.",
        features: ["Anuncios que venden", "Público ideal", "Más leads por menos"],
        color: "cyan"
    },
    {
        icon: <UserCheck className="w-8 h-8 text-purple-500" />,
        step: "Fase 02",
        title: "Filtramos y Atendemos",
        description: "Nuestra IA contesta en WhatsApp al segundo. Separa a los curiosos de los compradores reales y agenda citas automáticamente.",
        features: ["Atención 24/7", "Respuestas humanas", "Agenda llena"],
        color: "purple"
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
        step: "Fase 03",
        title: "Escalamos tu Negocio",
        description: "Toda la información llega organizada a tu equipo. Menos administración manual, más tiempo para cerrar ventas.",
        features: ["Cero trabajo manual", "Reportes en vivo", "Crecimiento constante"],
        color: "emerald"
    }
];

export default function ServicesSection() {
    return (
        <section id="servicios" className="py-32 bg-app relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-foreground">Tu Ruta al Éxito Digital.</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                        Olvídate de la complejidad técnica. Hemos diseñado un camino simple para que tu empresa venda más mientras tú te enfocas en lo importante.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Lines (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-slate-200 dark:bg-white/10 -translate-y-1/2 z-0" />

                    {pipeline.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-10 glass rounded-[48px] hover:border-cyan-500/30 transition-all group relative z-10 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-xl"
                        >
                            <div className="mb-10 flex items-center justify-between">
                                <div className={`p-4 bg-${s.color}-500/10 rounded-3xl border border-${s.color}-500/20 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                                    {s.icon}
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-[0.3em] text-${s.color}-500`}>{s.step}</span>
                            </div>

                            <h3 className="text-2xl font-black mb-4 text-foreground">{s.title}</h3>
                            <p className="text-muted mb-10 text-sm leading-relaxed font-medium">
                                {s.description}
                            </p>
                            
                            <ul className="space-y-4 mb-4">
                                {s.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                                        <div className={`w-1.5 h-1.5 rounded-full bg-${s.color}-500 shadow-[0_0_8px_rgba(0,0,0,0.1)]`} />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            {i < 2 && (
                                <div className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full items-center justify-center border-slate-200 dark:border-white/10 text-slate-400 group-hover:text-cyan-500 group-hover:scale-110 transition-all z-20 shadow-lg bg-white dark:bg-[#0B0F1E]">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
