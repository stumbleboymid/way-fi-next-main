'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Bot, Sparkles, Cpu, Zap, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const agents = [
    {
        name: "Eco-Consultora",
        role: "Administración & Estrategia",
        image: "/images/way-fi/CONSULTORA MODELO.png",
        description: "Especialista en gestión de agendas, citas y atención al cliente 24/7. Su aliado en la primera línea de contacto.",
        color: "cyan"
    },
    {
        name: "Orquestador N8N",
        role: "Automatización de Procesos",
        image: "/images/way-fi/MODELO N8N.png",
        description: "Motor de lógica pura. Conecta sus herramientas favoritas y automatiza flujos de trabajo complejos.",
        color: "purple"
    },
    {
        name: "Ingeniero Full-Stack",
        role: "Desarrollo & Despliegue",
        image: "/images/way-fi/FULL STRACK MODELO.png",
        description: "Transforma requerimientos en arquitecturas escalables. Desde el Frontend hasta el despliegue automático.",
        color: "emerald"
    }
];

export default function AIAgents() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [agentOrder, setAgentOrder] = useState([0, 1, 2]);

    useEffect(() => {
        const interval = setInterval(() => {
            setAgentOrder(prev => {
                const next = [...prev];
                // Fisher-Yates shuffle for a truly random position swap
                for (let i = next.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [next[i], next[j]] = [next[j], next[i]];
                }
                return next;
            });
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section 
            id="agentes" 
            className="py-32 relative overflow-hidden" 
            style={{ backgroundColor: '#ffffff' }}
        >
            {/* Background pattern to ensure it feels light and technical */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_24px]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-700">Agentes Senior Activos</span>
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-slate-900">
                        La Fuerza de Trabajo <br /> del Futuro.
                    </h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                        He potencializado mis agentes para que interactúen con tu empresa a un nivel de ingeniería Senior, garantizando resultados impecables en cada etapa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                    {[0, 1, 2].map((cardIdx) => {
                        const agentIdx = agentOrder[cardIdx];
                        const agent = agents[agentIdx];
                        
                        return (
                            <div key={cardIdx} className="group relative">
                                {/* Card Style - Force Light Background (STATIC CONTAINER) */}
                                <div className={`relative overflow-hidden rounded-[40px] border border-slate-200 transition-all duration-700 bg-white ${hoveredIndex === agentIdx ? 'shadow-2xl -translate-y-2' : 'shadow-sm'}`}>
                                    
                                    {/* Header Tab Style (STATIC) */}
                                    <div className="flex border-b border-slate-100 bg-slate-50/50">
                                        <div className="px-6 py-3 border-r border-slate-100 text-[9px] font-black uppercase tracking-widest text-slate-500">
                                            Agent_Profile
                                        </div>
                                        <div className="px-6 py-3 text-[9px] font-mono text-slate-400">v1.0.4</div>
                                    </div>

                                    {/* DYNAMIC CONTENT (AGENT FADES) */}
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={agent.name}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.8 }}
                                            onMouseEnter={() => setHoveredIndex(agentIdx)}
                                            onMouseLeave={() => setHoveredIndex(null)}
                                        >
                                            {/* Image Container */}
                                            <div className="relative aspect-[3/4] overflow-hidden grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000">
                                                <Image
                                                    src={agent.image}
                                                    alt={agent.name}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-40" />
                                            </div>

                                            {/* Info Content */}
                                            <div className="p-10 bg-white">
                                                <span className={`text-[10px] font-black uppercase tracking-widest mb-3 block text-${agent.color}-600`}>{agent.role}</span>
                                                <h3 className="text-2xl font-black text-slate-900 mb-4">{agent.name}</h3>
                                                <p className="text-sm text-slate-500 leading-relaxed font-medium mb-10 h-20">
                                                    {agent.description}
                                                </p>
                                                
                                                <button
                                                    onClick={() => window.dispatchEvent(new CustomEvent('open-concierge', { detail: { message: `Hola, me interesa la ayuda de ${agent.name}.` } }))}
                                                    className="w-full py-5 bg-slate-50 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all border border-slate-100 text-slate-900"
                                                >
                                                    Invocar Agente <ChevronRight size={14} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
