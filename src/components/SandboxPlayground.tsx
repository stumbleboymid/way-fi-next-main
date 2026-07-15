'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
    Users, Target, CheckCircle2, 
    ArrowRight, Rocket, TrendingUp,
    Zap, MousePointer2, RefreshCcw,
    ShieldCheck, Terminal, Search, Cpu,
    Share2, Instagram, Facebook, Ghost,
    Heart, ThumbsUp, Star, DollarSign
} from 'lucide-react';
import Image from 'next/image';
import confetti from 'canvas-confetti';

interface Stage {
    id: string;
    name: string;
    description: string;
    detail: string;
    milestones: string[];
    icon: React.ElementType;
    color: string;
    confettiType: string;
}

const STAGES: Stage[] = [
    {
        id: 'capture',
        name: '1. Atracción Estratégica',
        description: 'Tus anuncios atraen a prospectos interesados.',
        detail: 'Captamos el interés del cliente desde perfiles sociales optimizados.',
        milestones: ['Escaneando audiencia...', 'Disparando Ads...', 'Interés Detectado 🔥'],
        icon: Target,
        color: 'cyan',
        confettiType: 'default'
    },
    {
        id: 'qualify',
        name: '2. Filtro IA 24/7',
        description: 'Nuestra IA califica quién es un comprador real.',
        detail: 'Un agente de WhatsApp cualifica cada lead para asegurar que sea de alta calidad.',
        milestones: ['Iniciando Chat...', 'Validando Perfil...', 'Lead Calificado ⭐'],
        icon: Users,
        color: 'purple',
        confettiType: 'stars'
    },
    {
        id: 'close',
        name: '3. Éxito de Venta',
        description: 'El cliente listo llega a tu equipo de ventas.',
        detail: 'Sincronizamos al cliente perfecto con tu CRM, listo para facturar.',
        milestones: ['Sincronizando CRM...', 'Notificando Equipo...', 'Venta Potencial 💰'],
        icon: CheckCircle2,
        color: 'emerald',
        confettiType: 'money'
    }
];

const CONTEXTS = [
    { id: 'inmuebles', name: 'Sector Inmobiliario', focus: 'Casas y Terrenos' },
    { id: 'productos', name: 'Venta de Productos', focus: 'Retail & E-commerce' },
    { id: 'leads', name: 'Captación de Leads', focus: 'Servicios Profesionales' }
];

export default function SandboxPlayground() {
    const [activeStageIndex, setActiveStageIndex] = useState(0);
    const [activeContextIndex, setActiveContextIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isSimulating, setIsSimulating] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);
    const [currentMilestone, setCurrentMilestone] = useState('');
    
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { amount: 0.2 });
    
    const waitTimerRef = useRef<NodeJS.Timeout | null>(null);
    const startTimerRef = useRef<NodeJS.Timeout | null>(null);

    const activeStage = STAGES[activeStageIndex];
    const currentContext = CONTEXTS[activeContextIndex];

    const runConfetti = useCallback((type: string) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;

        const defaults = { origin: { x, y }, zIndex: 100 };

        if (type === 'money') {
            const scalar = 2;
            const money = confetti.shapeFromText({ text: '💵', scalar });
            confetti({ ...defaults, shapes: [money], particleCount: 40, spread: 50 });
        } else if (type === 'stars') {
            confetti({ ...defaults, particleCount: 80, spread: 70, colors: ['#ffea00', '#ffffff'], shapes: ['star'] });
        } else {
            confetti({ ...defaults, particleCount: 100, spread: 70, colors: ['#22d3ee', '#a78bfa'] });
        }
    }, []);

    const handleStageComplete = useCallback(() => {
        runConfetti(activeStage.confettiType);
        setIsSimulating(false);
        setIsWaiting(true);
    }, [activeStage, runConfetti]);

    // 1. Manejo del Progreso (Simulación Activa)
    useEffect(() => {
        let interval: NodeJS.Timeout;
        
        if (isInView && isSimulating && !isWaiting) {
            interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) return 100;
                    return prev + 1;
                });
            }, 35);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isInView, isSimulating, isWaiting]);

    // 2. Manejo de Hitos y Finalización de Etapa
    useEffect(() => {
        if (progress < 30) setCurrentMilestone(activeStage.milestones[0]);
        else if (progress < 70) setCurrentMilestone(activeStage.milestones[1]);
        else setCurrentMilestone(activeStage.milestones[2]);

        if (progress === 100 && isSimulating) {
            handleStageComplete();
        }
    }, [progress, activeStage, isSimulating, handleStageComplete]);

    // 3. Manejo de la Espera (Pausa entre etapas o ciclo)
    useEffect(() => {
        if (isInView && isWaiting) {
            const waitTime = activeStageIndex === 2 ? 5000 : 2000;
            
            waitTimerRef.current = setTimeout(() => {
                if (activeStageIndex === 2) {
                    setActiveContextIndex(prev => (prev + 1) % CONTEXTS.length);
                }
                const nextIndex = (activeStageIndex + 1) % STAGES.length;
                setActiveStageIndex(nextIndex);
                setProgress(0);
                setCurrentMilestone('');
                setIsWaiting(false);
                setIsSimulating(true);
            }, waitTime);
        }

        return () => {
            if (waitTimerRef.current) clearTimeout(waitTimerRef.current);
        };
    }, [isInView, isWaiting, activeStageIndex]);

    // 4. Disparo inicial con delay de 3s y reset a Inmuebles
    useEffect(() => {
        if (isInView) {
            // Siempre intentamos iniciar si no hay nada activo
            if (!isSimulating && !isWaiting && progress === 0) {
                setActiveContextIndex(0);
                setActiveStageIndex(0);
                startTimerRef.current = setTimeout(() => {
                    setIsSimulating(true);
                }, 3000);
            }
        } else {
            // Pausar y resetear si salimos de vista
            setIsSimulating(false);
            setIsWaiting(false);
            setProgress(0);
            if (startTimerRef.current) clearTimeout(startTimerRef.current);
            if (waitTimerRef.current) clearTimeout(waitTimerRef.current);
        }
        return () => { if (startTimerRef.current) clearTimeout(startTimerRef.current); };
    }, [isInView, isSimulating, isWaiting, progress]);

    return (
        <section id="sandbox" className="py-32 bg-white relative overflow-hidden border-t border-slate-100 transition-colors duration-500">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 border border-cyan-500/20 text-[10px] font-black uppercase tracking-widest mb-6">
                        <TrendingUp size={14} /> Entorno Autónomo (Sandbox)
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-slate-900 leading-none">
                        Tu Motor de <span className="text-cyan-500 italic">Ventas Inteligente.</span>
                    </h2>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium leading-relaxed mb-6">
                        Way-FI opera por ti. Quédate en esta sección y observa cómo el ecosistema recorre automáticamente las 3 etapas de tu crecimiento.
                    </p>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentContext.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="inline-block px-6 py-2 rounded-2xl bg-slate-50 border border-slate-100"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Simulando:</span>
                                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{currentContext.name}</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                    
                    {/* Selectors */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        {STAGES.map((s, idx) => {
                            const Icon = s.icon;
                            return (
                                <button
                                    key={s.id}
                                    onClick={() => {
                                        if (waitTimerRef.current) clearTimeout(waitTimerRef.current);
                                        setActiveStageIndex(idx);
                                        setProgress(0);
                                        setCurrentMilestone('');
                                        setIsWaiting(false);
                                        setIsSimulating(true);
                                    }}
                                    className={`p-6 rounded-[32px] border-2 transition-all text-left relative overflow-hidden ${
                                        activeStageIndex === idx 
                                        ? 'bg-white border-cyan-500 shadow-2xl shadow-cyan-500/10 scale-[1.02] z-20' 
                                        : 'bg-slate-50/50 border-transparent text-slate-400 opacity-60 hover:opacity-100 hover:bg-white'
                                    }`}
                                >
                                    <div className="flex items-center gap-4 relative z-10">
                                        <div className={`p-3 rounded-2xl ${activeStageIndex === idx ? `bg-${s.color}-500 text-white shadow-lg` : 'bg-white text-slate-300'}`}>
                                            <Icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className={`font-black text-[11px] uppercase tracking-widest ${activeStageIndex === idx ? 'text-slate-900' : 'text-slate-400'}`}>{s.name}</h4>
                                            <p className="text-[10px] text-slate-500 font-bold mt-1 leading-tight">{s.description}</p>
                                        </div>
                                    </div>
                                    {activeStageIndex === idx && (isSimulating || isWaiting) && (
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="absolute bottom-0 left-0 h-1 bg-cyan-500/30" />
                                    )}
                                </button>
                            );
                        })}
                        
                        <div className="mt-4 p-8 bg-slate-900 rounded-[40px] text-white shadow-2xl relative group overflow-hidden border border-white/10 flex flex-col items-center">
                             <div className="relative z-10 text-center">
                                <div className="relative w-12 h-12 mx-auto mb-4 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                                    <Image src="/images/way-fi/logo.png" alt="Way-FI" fill className="object-contain" />
                                </div>
                                <h4 className="font-black text-xl leading-tight mb-6 tracking-tight italic text-white">¿Listo para encender tu motor?</h4>
                                <button 
                                    onClick={() => window.dispatchEvent(new CustomEvent('open-concierge', { detail: { message: '¡Hola! Quiero activar mi motor de ventas con Way-FI.' } }))}
                                    className="w-full py-4 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-cyan-500 transition-all shadow-xl"
                                >
                                    Agendar Consultoría <ArrowRight size={16} />
                                </button>
                             </div>
                        </div>
                    </div>

                    {/* Visualizer */}
                    <div ref={containerRef} className="lg:col-span-8 rounded-[60px] border-4 border-white bg-slate-50 overflow-hidden flex flex-col shadow-[0_30px_60px_-12px_rgba(0,0,0,0.12)] relative">
                        
                        {/* Meta Header */}
                        <div className="bg-white border-b border-slate-100 px-10 py-8 flex items-center justify-between z-20 shadow-sm">
                            <div className="flex items-center gap-12">
                                <div className="space-y-1 text-left">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Protocolo_Activo</p>
                                    <p className="text-sm font-mono font-bold text-cyan-600 animate-pulse uppercase leading-none">WFI_AUTONOMY_v2.5</p>
                                </div>
                                <div className="h-10 w-px bg-slate-100" />
                                <div className="space-y-1 text-left">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Estado_Seguridad</p>
                                    <div className="flex gap-1.5 items-center">
                                        {[...Array(6)].map((_, i) => (
                                            <motion.div 
                                                key={i}
                                                animate={isSimulating ? { opacity: [0.3, 1, 0.3], scaleY: [1, 1.8, 1] } : {}}
                                                transition={{ duration: 0.4, delay: i * 0.1, repeat: Infinity }}
                                                className="w-4 h-1.5 rounded-full bg-emerald-500/40" 
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                    <span className="text-[12px] font-black text-emerald-600 uppercase tracking-widest">99.9% Operatividad</span>
                                </div>
                                <span className="text-[8px] font-mono text-slate-300 mt-1 uppercase tracking-widest">secure_verified_engine</span>
                            </div>
                        </div>

                        {/* Interactive Content - Always White */}
                        <div className="flex-1 p-16 flex flex-col items-center justify-center text-center relative bg-white">
                            
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-[0.03] pointer-events-none">
                                <Image src="/images/way-fi/logo.png" alt="" fill className="object-contain" />
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeStage.id + isSimulating}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    className="w-full flex flex-col items-center relative z-10"
                                >
                                    <div className="mb-16 relative w-full flex items-center justify-center h-64">
                                        {activeStage.id === 'capture' && (
                                            <div className="flex gap-6 items-center">
                                                <ProfileCard avatar="F" icon={<Facebook size={14} />} color="text-blue-600" isSimulating={isSimulating} emojis={['❤️', '👍', '🔥']} />
                                                <ProfileCard avatar="I" icon={<Instagram size={14} />} color="text-pink-500" isSimulating={isSimulating} emojis={['😍', '✨', '⭐']} delay={0.2} />
                                                <ProfileCard avatar="S" icon={<Ghost size={14} />} color="text-yellow-500" isSimulating={isSimulating} emojis={['⚡', '🙌', '🚀']} delay={0.4} />
                                            </div>
                                        )}

                                        {activeStage.id === 'qualify' && (
                                            <div className="w-56 h-72 bg-slate-50 border-4 border-slate-200 rounded-[40px] overflow-hidden shadow-2xl relative">
                                                <div className="bg-slate-200 h-10 flex items-center justify-center gap-1.5 shadow-inner">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                                </div>
                                                <div className="p-5 space-y-4 text-left">
                                                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="w-4/5 bg-white p-3 rounded-2xl rounded-tl-none text-[9px] font-bold text-slate-600 shadow-sm border border-slate-100">¿Interesado en {currentContext.name}?</motion.div>
                                                    <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="w-3/5 bg-cyan-600 p-3 rounded-2xl rounded-tr-none text-[9px] font-bold text-white ml-auto shadow-md">¡Sí! Busco algo urgente.</motion.div>
                                                    {isSimulating && progress > 60 && (
                                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-full bg-emerald-500 text-white p-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center shadow-lg">Lead Calificado ⭐⭐⭐</motion.div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {activeStage.id === 'close' && (
                                            <div className="relative w-full max-w-sm bg-slate-50 rounded-[40px] border-4 border-white p-10 shadow-inner overflow-hidden flex flex-col items-center">
                                                <div className="flex items-center justify-between w-full mb-8">
                                                    <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest">Crecimiento_ROI</span>
                                                    <DollarSign size={24} className="text-emerald-500" />
                                                </div>
                                                <motion.div 
                                                    animate={isSimulating ? { scale: [1, 1.1, 1], color: ['#0f172a', '#10b981', '#0f172a'] } : {}}
                                                    className="text-6xl font-black text-slate-900 mb-6 tracking-tighter"
                                                >
                                                    {isSimulating ? `$${(progress * 2850).toLocaleString()}` : '$285,000'}
                                                </motion.div>
                                                <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                                    <motion.div animate={{ width: `${progress}%` }} className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="h-32 flex flex-col items-center justify-center">
                                        <h3 className="text-4xl font-black text-slate-950 mb-4 tracking-tight leading-tight uppercase">{activeStage.name.split('. ')[1]}</h3>
                                        <AnimatePresence mode="wait">
                                            {isSimulating ? (
                                                <motion.p key="mile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-cyan-600 font-mono text-[12px] font-black uppercase tracking-[0.5em] animate-pulse text-center">
                                                    {currentMilestone}
                                                </motion.p>
                                            ) : isWaiting ? (
                                                <motion.div key="waiting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-2">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pausa de Ciclo</span>
                                                    <div className="flex gap-1">
                                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-cyan-500 rounded-full" />
                                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-cyan-500 rounded-full" />
                                                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-cyan-500 rounded-full" />
                                                    </div>
                                                </motion.div>
                                            ) : (
                                                <motion.p key="det" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-slate-500 text-lg font-medium max-w-md leading-relaxed italic text-center">
                                                    "{activeStage.detail}"
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <div className="mt-8 flex flex-col items-center gap-3">
                                        <div className="flex gap-2">
                                            {[0, 1, 2].map((idx) => (
                                                <div key={idx} className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${activeStageIndex === idx ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] scale-125' : 'bg-slate-200'}`} />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Modo Autónomo Activo</span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />
        </section>
    );
}

interface ProfileCardProps {
    avatar: string;
    icon: React.ReactNode;
    isSimulating: boolean;
    emojis: string[];
    delay?: number;
    color: string;
}

function ProfileCard({ avatar, icon, isSimulating, emojis, delay = 0, color }: ProfileCardProps) {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.8 }}
            className="w-32 bg-white border border-slate-100 rounded-[32px] p-5 shadow-2xl relative group"
        >
            <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-xs font-black text-white mb-4 shadow-lg group-hover:rotate-6 transition-transform">
                    {avatar}
                </div>
                <div className={`flex items-center gap-1.5 mb-3 ${color}`}>
                    {icon}
                    <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400">Social</span>
                </div>
                <div className="space-y-1.5 w-full">
                    <div className="h-2 w-full bg-slate-50 rounded-full" />
                    <div className="h-2 w-2/3 bg-slate-50 rounded-full mx-auto" />
                </div>
            </div>

            {isSimulating && emojis.map((e: string, i: number) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 0, scale: 0.5 }}
                    animate={{ opacity: [0, 1, 0], y: -80, x: (i % 2 === 0 ? -30 : 30), scale: [0.5, 1.5, 0.5] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: delay + (i * 0.5) }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 text-2xl z-30 pointer-events-none"
                >
                    {e}
                </motion.div>
            ))}
        </motion.div>
    );
}
