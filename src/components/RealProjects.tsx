'use client';

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
    Building2, ShieldCheck, Cpu, ArrowUpRight, Zap, 
    MessageSquare, FileText, Phone, MoreVertical, 
    Search, Terminal, Play, CheckCircle2, Rocket,
    Video, RefreshCcw
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

// --- Mini WhatsApp Simulator for Real Estate Case ---
function RealEstateDemo() {
    const [messages, setMessages] = useState<any[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.2 }); // More sensitive
    const flowIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const runFlow = async () => {
        if (isTyping || messages.length > 0) {
            if (messages.length > 0) return;
        }
        
        setIsFinished(false);
        setMessages([]);
        await new Promise(r => setTimeout(r, 800));
        setMessages([{ sender: 'user', text: '¡Hola! Me interesa la casa en Polanco.' }]);
        
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsTyping(false);
        setMessages(prev => [...prev, { 
            sender: 'bot', 
            text: '¡Hola! 👋 Claro, es una excelente opción. ¿Te gustaría ver el recorrido virtual o agendar una cita?',
            type: 'options'
        }]);

        await new Promise(r => setTimeout(r, 1200));
        setMessages(prev => [...prev, { sender: 'user', text: 'Agendar cita' }]);

        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsTyping(false);
        setMessages(prev => [...prev, { 
            sender: 'bot', 
            text: 'Perfecto. Tengo disponible mañana a las 10:00 AM o 4:00 PM. ¿Cuál prefieres?' 
        }]);
        setIsFinished(true);
    };

    const restartDemo = () => {
        setMessages([]);
        setIsFinished(false);
        setIsTyping(false);
        runFlow();
    };

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isInView) {
            if (messages.length === 0 && !isTyping && !isFinished) {
                runFlow();
            } else if (isFinished) {
                timer = setTimeout(() => {
                    restartDemo();
                }, 10000);
            }
        } else {
            // Reset when out of view
            setMessages([]);
            setIsFinished(false);
            setIsTyping(false);
        }
        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [isInView, isFinished, messages.length, isTyping]);

    return (
        <div ref={containerRef} className="w-full h-[400px] bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden flex flex-col shadow-inner">
            <div className="bg-[#202c33] p-3 flex items-center gap-2 text-white">
                <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center"><MessageSquare size={16} /></div>
                <div className="flex-1"><p className="text-[12px] font-bold">Asistente Inmobiliario</p></div>
                <button onClick={runFlow} className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition-all"><Play size={12} fill="currentColor" /></button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans" style={{backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: 'contain', backgroundBlendMode: 'overlay'}}>
                {messages.length === 0 && !isTyping && (
                    <div className="h-full flex items-center justify-center text-slate-400 text-[10px] uppercase font-black tracking-widest text-center px-8">
                        Simulación Automática Activa...
                    </div>
                )}
                {messages.map((m, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: m.sender === 'user' ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-2 px-3 rounded-2xl max-w-[85%] text-[11px] shadow-sm ${m.sender === 'user' ? 'bg-[#005c4b] text-white rounded-tr-none' : 'bg-white dark:bg-[#202c33] text-slate-800 dark:text-[#e9edef] rounded-tl-none'}`}>
                            {m.text}
                        </div>
                    </motion.div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-white dark:bg-[#202c33] p-2 px-3 rounded-2xl rounded-tl-none flex gap-1">
                            <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" />
                            <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                            <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// --- Mini OCR Simulator for Insurance Case ---
function InsuranceDemo() {
    const [status, setStatus] = useState('idle'); // idle, uploading, extracting, ready
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { amount: 0.2 }); // More sensitive
    const [isFinished, setIsFinished] = useState(false);
    
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isInView) {
            if (status === 'idle' && !isFinished) {
                startDemo();
            } else if (isFinished) {
                timer = setTimeout(() => {
                    restartDemo();
                }, 10000);
            }
        } else {
            // Reset when out of view
            setStatus('idle');
            setIsFinished(false);
        }
        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [isInView, status, isFinished]);

    const startDemo = async () => {
        setIsFinished(false);
        setStatus('uploading');
        await new Promise(r => setTimeout(r, 1200));
        setStatus('extracting');
        await new Promise(r => setTimeout(r, 1800));
        setStatus('ready');
        setIsFinished(true);
    };

    const restartDemo = () => {
        setStatus('idle');
        setIsFinished(false);
        startDemo();
    };

    return (
        <div ref={containerRef} className="w-full h-[400px] bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden flex flex-col p-6 font-mono text-[10px]">
            <div className="flex items-center justify-between mb-6">
                <span className="text-slate-400 uppercase tracking-widest font-black">Extractor_Unit v2.1</span>
                <button onClick={startDemo} className="px-4 py-2 bg-purple-500 text-white rounded-xl font-bold hover:bg-purple-600 transition-all flex items-center gap-2">
                    <Play size={12} fill="currentColor" /> Reiniciar
                </button>
                     <div className="flex-1 flex flex-col gap-4">
                {/* Main Visualization Area */}
                <div className={`flex-1 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 transition-all relative overflow-hidden ${status === 'ready' ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-200 dark:border-white/10'}`}>
                    
                    {status === 'idle' && (
                        <div className="flex flex-col items-center gap-3">
                            <FileText size={32} className="text-slate-300" />
                            <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Esperando Póliza/ID</span>
                        </div>
                    )}

                    {(status === 'uploading' || status === 'extracting') && (
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-24 h-32 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-white/10 relative overflow-hidden flex flex-col items-center justify-center">
                                <FileText size={32} className="text-slate-300 mb-2" />
                                <div className="text-[7px] font-black uppercase text-slate-400">poliza.pdf</div>
                                <motion.div 
                                    animate={{ y: [0, 120, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute top-0 left-0 right-0 h-0.5 bg-cyan-500 shadow-[0_0_10px_#06b6d4] z-10"
                                />
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest animate-pulse ${status === 'uploading' ? 'text-purple-500' : 'text-cyan-500'}`}>
                                {status === 'uploading' ? 'Cargando...' : 'Extrayendo Datos...'}
                            </span>
                        </div>
                    )}

                    {status === 'ready' && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }} 
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-full space-y-4 font-mono"
                        >
                            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                                <span className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Detalle de Extracción</span>
                                <Cpu size={12} className="text-emerald-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: 'TITULAR', val: 'JUAN PÉREZ' },
                                    { label: 'SUMA', val: '$2,500,000' },
                                    { label: 'RIESGO', val: 'BAJO' },
                                    { label: 'DESC.', val: '15%' }
                                ].map((d, i) => (
                                    <div key={i} className="bg-black/20 p-3 rounded-xl border border-white/5">
                                        <p className="text-[8px] text-slate-400 mb-1">{d.label}</p>
                                        <p className="text-[10px] text-cyan-400 font-bold">{d.val}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 bg-black/40 rounded-xl border border-emerald-500/20 text-[9px] text-emerald-400/80 leading-tight">
                                {`{ "status": "verified", "engine": "wayfi-vision-v2" }`}
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Small Confirmation Area at Bottom */}
                <AnimatePresence>
                    {status === 'ready' && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center justify-center gap-3 py-3 px-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl"
                        >
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Carga Exitosa y Confirmada</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
        </div>
    );
}

export default function RealProjects() {
    return (
        <section id="proyectos" className="py-32 relative bg-app">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto mb-20 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest mb-6">
                        <Video size={14} /> Demos de Ecosistemas
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-foreground">
                        Capacidades en <br /><span className="text-slate-400 italic">Operación Real.</span>
                    </h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                        No explicamos lo que hacemos, te lo mostramos. Estos son flujos activos que ya están ahorrando horas de trabajo a nuestros aliados.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
                    {/* Project 1: Inmobiliaria */}
                    <div className="space-y-8">
                        <div className="glass p-8 rounded-[40px] border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F1E]">
                            <div className="flex items-center justify-between mb-8">
                                <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                                    <Building2 size={24} />
                                </div>
                                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Case_Study_01: Real_Estate</span>
                            </div>
                            <h3 className="text-3xl font-black mb-4 text-foreground">Ecosistema Inmobiliario</h3>
                            <p className="text-muted text-sm leading-relaxed mb-10 h-16">
                                Captación de leads 24/7. La IA cualifica el interés, envía catálogos y agenda citas en el calendario del equipo humano.
                            </p>
                            <RealEstateDemo />
                        </div>
                    </div>

                    {/* Project 2: Seguros */}
                    <div className="space-y-8">
                        <div className="glass p-8 rounded-[40px] border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F1E]">
                            <div className="flex items-center justify-between mb-8">
                                <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 border border-purple-500/20">
                                    <ShieldCheck size={24} />
                                </div>
                                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Case_Study_02: Insurance_AI</span>
                            </div>
                            <h3 className="text-3xl font-black mb-4 text-foreground">Captura y Cotización Pro</h3>
                            <p className="text-muted text-sm leading-relaxed mb-10 h-16">
                                Extracción automática de datos desde fotos de pólizas o IDs. Emisión de cotizaciones al instante sin errores manuales.
                            </p>
                            <InsuranceDemo />
                        </div>
                    </div>
                </div>
                
                <div className="mt-20 text-center">
                    <button 
                        onClick={() => window.dispatchEvent(new CustomEvent('open-concierge', { detail: { message: 'Hola, me gustaría replicar una de estas demos en mi negocio.' } }))}
                        className="px-12 py-5 bg-foreground text-background font-black rounded-2xl hover:scale-105 transition-all text-xs uppercase tracking-[0.2em] shadow-2xl"
                    >
                        Replicar estos logros en mi empresa
                    </button>
                </div>
            </div>
        </section>
    );
}
