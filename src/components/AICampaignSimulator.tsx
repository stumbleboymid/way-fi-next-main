'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
    Sparkles, Upload, Zap, ArrowRight, 
    Code2, Eye, Terminal, CheckCircle2, 
    Image as ImageIcon, Share2, Rocket,
    Layers, Cpu, MessageSquare, X, RefreshCcw,
    Search, Scan
} from 'lucide-react';

const CAMPAIGNS: any = {
    car: {
        title: "Estrategia Automotriz",
        logic: { model: "Vision-Pro", process: "Object_Detection", automation: "Meta_API" },
        copy: "Libera la potencia. El nuevo deportivo que redefine el camino. Crédito instantáneo vía WhatsApp.",
        visual: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
        specs: { model: "Sport Z", year: "2024", doors: "2", seats: "2" }
    },
    house: {
        title: "Estrategia Inmobiliaria",
        logic: { model: "Spatial-IA", process: "Structure_Analysis", automation: "n8n_Webhook" },
        copy: "Tu próximo hogar no es un sueño. Es una cita. Cualificación automática en 30 segundos.",
        visual: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        specs: { beds: "4", baths: "3 1/2", area: "320m2", parking: "2" }
    }
};

export default function AICampaignSimulator() {
    const [selection, setSelection] = useState<string | null>(null);
    const [customPreview, setCustomPreview] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);
    const [socialPlatform, setSocialPlatform] = useState<'fb' | 'ig' | 'tk'>('fb');
    const [isAutoCycling, setIsAutoCycling] = useState(false);
    const [userInteracted, setUserInteracted] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.3 });
    const cycleTimerRef = useRef<NodeJS.Timeout | null>(null);
    const focusTimerRef = useRef<NodeJS.Timeout | null>(null);

    const addLog = (msg: string) => {
        setLogs(prev => [...prev.slice(-4), `> ${msg}`]);
    };

    const processFile = async (file: File) => {
        // Clear previous
        setCustomPreview(null);
        setSelection(null);
        
        // If it's a real file (not a dummy from example buttons)
        if (file.size > 0) {
            const url = URL.createObjectURL(file);
            setCustomPreview(url);
        }

        setIsAnalyzing(true);
        setLogs([]);

        addLog("Iniciando escaneo de imagen...");
        await new Promise(r => setTimeout(r, 1000));
        addLog("Identificando categorías comerciales...");
        await new Promise(r => setTimeout(r, 1200));
        addLog("Diseñando flujo de conversión...");
        await new Promise(r => setTimeout(r, 1500));

        // Determinar tipo basado en nombre o azar para la demo
        const type = file.name.toLowerCase().includes('car') ? 'car' : 'house';
        setSelection(type);
        setIsAnalyzing(false);
        addLog("Ecosistema listo para despliegue.");
    };

    // Auto-cycle logic with focus handling
    const hasStartedRef = useRef(false);

    useEffect(() => {
        let platformInterval: NodeJS.Timeout;
        let startTimer: NodeJS.Timeout;

        if (isInView && !userInteracted) {
            // Auto-select car if nothing is selected yet
            if (!selection && !hasStartedRef.current) {
                startTimer = setTimeout(() => {
                    setSelection('car');
                    hasStartedRef.current = true;
                }, 2000); 
            }

            // Start cycling platforms only if we have a selection
            if (selection) {
                platformInterval = setInterval(() => {
                    setSocialPlatform(prev => {
                        if (prev === 'fb') return 'ig';
                        if (prev === 'ig') return 'tk';
                        
                        if (prev === 'tk') {
                            setSelection(curr => (curr === 'car' ? 'house' : 'car'));
                            return 'fb';
                        }
                        return 'fb';
                    });
                }, 6000);
            }
        } else if (!isInView) {
            setSelection(null);
            setSocialPlatform('fb');
            setUserInteracted(false);
            setLogs([]);
            hasStartedRef.current = false;
        }

        return () => {
            if (startTimer) clearTimeout(startTimer);
            if (platformInterval) clearInterval(platformInterval);
        };
    }, [isInView, selection, userInteracted]);

    const handlePlatformClick = (p: 'fb' | 'ig' | 'tk') => {
        setSocialPlatform(p);
        setUserInteracted(true);
        setIsAutoCycling(false);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) processFile(file);
    };

    return (
        <section className="py-24 bg-app relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-6">
                        <Scan size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Laboratorio de Visión IA</span>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-foreground">Tu Imagen, <span className="text-cyan-500 text-slate-400 dark:text-slate-500 italic">nuestra estrategia.</span></h2>
                    <p className="text-muted text-lg max-w-xl mx-auto font-medium">Sube una foto y observa cómo nuestros agentes diseñan un ecosistema publicitario completo en segundos.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Left: Interactive Dropzone */}
                    <div className="glass p-10 rounded-[48px] border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 flex flex-col justify-between shadow-2xl">
                        <div>
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-foreground flex items-center gap-2">
                                    <Upload size={20} className="text-cyan-500" />
                                    Subida de Activos
                                </h3>
                                <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-black/20 text-slate-500 text-[9px] font-bold uppercase tracking-widest">v2.0 Beta</div>
                            </div>
                            
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                className="group p-16 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[32px] flex flex-col items-center justify-center gap-6 text-slate-400 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all cursor-pointer relative overflow-hidden h-72"
                            >
                                <AnimatePresence mode="wait">
                                    {customPreview ? (
                                        <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                                            <img src={customPreview} className="w-full h-full object-cover" alt="Custom Asset" />
                                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                                                <RefreshCcw size={40} className="text-white mb-3 animate-spin-slow" />
                                                <span className="text-xs text-white font-black uppercase tracking-widest">Cambiar Imagen</span>
                                            </div>
                                        </motion.div>
                                    ) : isAnalyzing ? (
                                        <motion.div key="loading-icon" initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4">
                                            <div className="w-20 h-20 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-500 animate-pulse">Escaneando...</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div key="empty-icon" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4">
                                            <div className="w-20 h-20 rounded-3xl bg-slate-50 dark:bg-black/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                                                <ImageIcon size={40} className="text-slate-300 dark:text-slate-600" />
                                            </div>
                                            <div className="text-center">
                                                <span className="text-sm font-black text-foreground block mb-1">Arrastra o haz click</span>
                                                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">JPG, PNG, WebP</span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                            </div>
                        </div>

                        {/* Examples */}
                        <div className="mt-10">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">¿No tienes fotos? Prueba estas:</p>
                            <div className="flex gap-4">
                                <button onClick={() => processFile(new File([], "car_demo.jpg"))} className="flex-1 py-4 bg-slate-50 dark:bg-black/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500 hover:text-white transition-all border border-slate-100 dark:border-white/5">Auto Deportivo</button>
                                <button onClick={() => processFile(new File([], "house_demo.jpg"))} className="flex-1 py-4 bg-slate-50 dark:bg-black/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500 hover:text-white transition-all border border-slate-100 dark:border-white/5">Residencia Pro</button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Agent Reasoning & Result */}
                    <div className="bg-[#020617] rounded-[48px] border border-slate-800 dark:border-white/10 overflow-hidden flex flex-col shadow-2xl min-h-[500px]">
                        {/* Tab Header */}
                        <div className="flex border-b border-slate-800 dark:border-white/5 bg-slate-900/50">
                            <div className="px-8 py-5 border-r border-slate-800 dark:border-white/5 bg-black text-cyan-400 flex items-center gap-3">
                                <Terminal size={16} />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] font-mono">Agent_Reasoning</span>
                            </div>
                            <div className="flex-1 flex px-4">
                                {['fb', 'ig', 'tk'].map((p) => (
                                    <button 
                                        key={p}
                                        onClick={() => handlePlatformClick(p as any)}
                                        className={`flex-1 text-[9px] font-black uppercase tracking-widest transition-colors relative ${socialPlatform === p ? 'text-white' : 'text-slate-600 hover:text-slate-400'}`}
                                    >
                                        {p.toUpperCase()}
                                        {socialPlatform === p && (
                                            <motion.div layoutId="social-tab" className="absolute bottom-0 left-4 right-4 h-0.5 bg-cyan-500 shadow-[0_0_8px_#22d3ee]" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 p-10 font-mono text-[12px] leading-relaxed relative flex flex-col justify-between">
                            <AnimatePresence mode="wait">
                                {isAnalyzing ? (
                                    <motion.div key="anal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                                        {logs.map((log, i) => <div key={i} className="text-slate-500">{log}</div>)}
                                        <div className="text-cyan-500 animate-pulse mt-8 border-t border-white/5 pt-4">Calculando ROI estimado... [88%]</div>
                                    </motion.div>
                                ) : selection ? (
                                    <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 h-full flex flex-col justify-between">
                                        <div className="space-y-6">
                                            {/* REALISTIC PROFILE UI */}
                                            <div className="flex items-center justify-between text-white border-b border-white/5 pb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs shadow-lg ${socialPlatform === 'fb' ? 'bg-blue-600' : socialPlatform === 'ig' ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-black border border-white/20'}`}>
                                                        W
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-[10px] font-black uppercase tracking-widest">Way-FI Official</span>
                                                            <CheckCircle2 size={10} className="text-blue-400" />
                                                        </div>
                                                        <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Publicidad • {socialPlatform === 'fb' ? 'Sugerido' : socialPlatform === 'ig' ? 'Patrocinado' : 'Para ti'}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={`relative rounded-[32px] overflow-hidden border border-white/10 group shadow-2xl bg-black transition-all duration-500 ${socialPlatform === 'tk' ? 'h-80 w-56 mx-auto' : socialPlatform === 'ig' ? 'h-64' : 'h-56'}`}>
                                                <img src={customPreview || CAMPAIGNS[selection].visual} className={`w-full h-full object-cover transition-all duration-1000 ${socialPlatform === 'tk' ? 'scale-110 opacity-60' : 'group-hover:scale-105'}`} alt="Strategy Result" />
                                                
                                                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black via-black/20 to-transparent">
                                                    <p className={`text-white font-sans mb-3 ${socialPlatform === 'tk' ? 'text-[10px] font-black italic leading-tight' : 'text-[11px] leading-relaxed'}`}>
                                                        {CAMPAIGNS[selection].copy}
                                                    </p>
                                                    <div className={`flex gap-3 ${socialPlatform === 'tk' ? 'flex-col' : ''}`}>
                                                        <button className="px-6 py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-cyan-500">Más Info</button>
                                                    </div>
                                                </div>

                                                {/* DATA OVERLAYS (ICONS) */}
                                                <div className="absolute top-6 right-6 flex flex-col gap-2">
                                                    {selection === 'house' && CAMPAIGNS[selection].specs && (
                                                        <>
                                                            <div className="px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl flex items-center gap-2 border border-white/10 shadow-xl">
                                                                <Layers size={12} className="text-cyan-400" />
                                                                <span className="text-[9px] font-bold text-white">{CAMPAIGNS[selection].specs.beds} Rec.</span>
                                                            </div>
                                                            <div className="px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl flex items-center gap-2 border border-white/10 shadow-xl">
                                                                <RefreshCcw size={12} className="text-purple-400" />
                                                                <span className="text-[9px] font-bold text-white">{CAMPAIGNS[selection].specs.baths} Baños</span>
                                                            </div>
                                                        </>
                                                    )}
                                                    {selection === 'car' && CAMPAIGNS[selection].specs && (
                                                        <>
                                                            <div className="px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl flex items-center gap-2 border border-white/10 shadow-xl">
                                                                <Cpu size={12} className="text-cyan-400" />
                                                                <span className="text-[9px] font-bold text-white">{CAMPAIGNS[selection].specs.year} Mod.</span>
                                                            </div>
                                                            <div className="px-3 py-2 bg-black/60 backdrop-blur-md rounded-xl flex items-center gap-2 border border-white/10 shadow-xl">
                                                                <Rocket size={12} className="text-emerald-400" />
                                                                <span className="text-[9px] font-bold text-white">{CAMPAIGNS[selection].specs.doors} Puertas</span>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <button 
                                            onClick={() => window.dispatchEvent(new CustomEvent('open-concierge', { detail: { message: `¡Hola! El simulador generó una ${CAMPAIGNS[selection].title} para ${socialPlatform.toUpperCase()} y quiero que la implementemos.` } }))}
                                            className="w-full py-5 bg-white text-black font-black rounded-3xl flex items-center justify-center gap-3 hover:bg-cyan-500 transition-all uppercase text-[11px] tracking-[0.2em] shadow-xl group mt-4"
                                        >
                                            Activar en {socialPlatform.toUpperCase()} <Rocket size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </button>
                                    </motion.div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-center opacity-10">
                                        <Rocket size={80} className="mb-6 text-white" />
                                        <p className="text-[14px] font-black uppercase tracking-[0.5em] text-white">System_Waiting_Input</p>
                                    </div>
                                )}
                            </AnimatePresence>

                            {/* Signature Footer */}
                            <div className="pt-8 mt-8 border-t border-white/5 opacity-30 flex items-center justify-between">
                                <span className="text-[9px] uppercase tracking-widest font-bold">Way-FI / Vision_Module</span>
                                <span className="text-[9px] uppercase tracking-widest font-mono">Status: Optimal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
