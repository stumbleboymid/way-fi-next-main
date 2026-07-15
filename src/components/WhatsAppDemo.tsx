'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Zap, MessageSquare, Clock, Users, BarChart3, 
  ChevronLeft, Phone, MoreVertical, Send, Image as ImageIcon, X, 
  Terminal, Building2, Package, Target, Play, RefreshCcw
} from 'lucide-react';

const SCENARIOS: any = {
  propiedades: {
    title: "Consultar Catálogo Inmobiliario",
    userMsg: "¡Hola! Me gustaría ver las propiedades disponibles.",
    flow: [
      { sender: 'bot', text: "¡Hola! 👋 Qué gusto saludarte. Déjame revisar el sistema..." },
      { sender: 'bot', text: "Encontré estas propiedades destacadas en nuestro ecosistema:", type: 'card', title: 'Residencia Moderna Polanco', price: '$8,500,000 MXN', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400' }
    ]
  },
  productos: {
    title: "Consulta de Inventario / Servicios",
    userMsg: "¡Hola! ¿Tienen productos o vacantes disponibles?",
    flow: [
      { sender: 'bot', text: "Claro, aquí tienes el catálogo de tus productos/servicios actualizados en tiempo real:" },
      { sender: 'bot', type: 'card', title: 'Laptop Pro X15', price: '$25,000 MXN', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400' }
    ]
  },
  leads: {
    title: "Seguimiento de Prospectos",
    userMsg: "Hola bot, dime el estatus de los leads capturados recientemente.",
    flow: [
      { sender: 'bot', text: "Revisando tu base de prospectos... Aquí tienes tus leads más recientes:" },
      { sender: 'bot', type: 'lead', name: 'Juan Pérez', phone: '+52 55 1234 5678', interested: 'Departamento Loft A' },
      { sender: 'bot', text: "¿Deseas que llame a alguno de ellos con nuestro agente de voz automatizado? 🤖📞" }
    ]
  }
};

export default function WhatsAppDemo() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.2 });

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-4), `> ${msg}`]);
  };

  const startDemo = async (type: string) => {
    if (isTyping) return;
    setIsFinished(false);
    setActiveScenario(type);
    setMessages([]);
    setLogs([]);
    addLog(`Iniciando Escenario: ${type.toUpperCase()}`);

    // User Message
    await new Promise(r => setTimeout(r, 500));
    setMessages(prev => [...prev, { sender: 'user', text: SCENARIOS[type].userMsg, timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    addLog(`POST /api/v1/messages/incoming`);

    // Bot Response
    for (const step of SCENARIOS[type].flow) {
        setIsTyping(true);
        addLog(`IA_THINKING: Procesando intención...`);
        await new Promise(r => setTimeout(r, 1500));
        setIsTyping(false);
        setMessages(prev => [...prev, { ...step, timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
        addLog(`HTTP_200: Respuesta enviada con éxito.`);
    }
    setIsFinished(true);
  };

  const restartDemo = () => {
    setMessages([]);
    setIsFinished(false);
    setIsTyping(false);
    startDemo('propiedades');
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isInView) {
      if (!activeScenario && !isTyping && !isFinished) {
        startDemo('propiedades');
      } else if (isFinished) {
        timer = setTimeout(() => {
          restartDemo();
        }, 15000); // 15s pause after finished
      }
    } else {
      setActiveScenario(null);
      setMessages([]);
      setIsFinished(false);
      setIsTyping(false);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [isInView, activeScenario, isFinished, isTyping]);

  return (
    <div ref={containerRef} className="w-full py-24 bg-white/5 border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Side: Control Panel (Hyperframes style) */}
            <div className="lg:col-span-7 w-full space-y-10">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 text-[10px] font-black uppercase tracking-widest mb-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                        Infraestructura Conversacional
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
                        Tu empresa, <br /><span className="text-slate-500">dentro de WhatsApp.</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                        Conectamos tus sistemas en tiempo real. La IA reconoce a tus clientes, consulta el stock y cierra agendas sin que muevas un dedo.
                    </p>
                </div>

                {/* Scenario Selection */}
                <div className="glass p-8 rounded-[32px] border-white/10 space-y-8 bg-white/5">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Selecciona un Escenario Pro</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button onClick={() => startDemo('propiedades')} className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 ${activeScenario === 'propiedades' ? 'border-cyan-500 bg-cyan-500/10 text-white' : 'border-white/10 hover:border-white/20 text-slate-400'}`}>
                                <Building2 size={24} />
                                <span className="text-[10px] font-bold uppercase">Inmuebles</span>
                            </button>
                            <button onClick={() => startDemo('productos')} className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 ${activeScenario === 'productos' ? 'border-cyan-500 bg-cyan-500/10 text-white' : 'border-white/10 hover:border-white/20 text-slate-400'}`}>
                                <Package size={24} />
                                <span className="text-[10px] font-bold uppercase">Productos</span>
                            </button>
                            <button onClick={() => startDemo('leads')} className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 ${activeScenario === 'leads' ? 'border-cyan-500 bg-cyan-500/10 text-white' : 'border-white/10 hover:border-white/20 text-slate-400'}`}>
                                <Target size={24} />
                                <span className="text-[10px] font-bold uppercase">Leads</span>
                            </button>
                        </div>
                    </div>

                    {/* Console Logs */}
                    <div className="bg-[#020617] p-6 rounded-2xl border border-white/5 font-mono text-[10px] h-32 overflow-y-auto">
                        <div className="flex items-center gap-2 text-slate-600 mb-3 pb-2 border-b border-white/5 uppercase font-bold tracking-widest">
                            <Terminal size={12} /> API_ORCHESTRATOR_LOGS
                        </div>
                        {logs.length === 0 ? <div className="text-slate-700 italic">Esperando comando...</div> : logs.map((log, i) => (
                            <div key={i} className="text-cyan-500/80 mb-1">{log}</div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side: Phone Simulator */}
            <div className="lg:col-span-5 flex justify-center w-full">
                <div className="relative w-[320px] h-[640px] bg-[#0B0F1E] rounded-[3.5rem] p-3 border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-800 rounded-b-3xl z-20" />
                    
                    <div className="w-full h-full bg-[#f0f2f5] dark:bg-[#0b141a] rounded-[2.8rem] overflow-hidden flex flex-col">
                        {/* WhatsApp Header */}
                        <div className="bg-[#202c33] p-4 pt-10 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center text-white">
                                <MessageSquare size={20} />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-white text-sm">Way-FI Expert Bot</p>
                                <p className="text-[10px] text-cyan-400 animate-pulse">{isTyping ? 'escribiendo...' : 'en línea'}</p>
                            </div>
                            <MoreVertical className="text-slate-400" size={16} />
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scroll-smooth" style={{backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundBlendMode: 'overlay', backgroundSize: 'contain'}}>
                            {messages.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-slate-500 text-[10px] text-center px-8 uppercase font-black tracking-widest leading-loose opacity-40">
                                    Selecciona un escenario para ver el ecosistema en acción
                                </div>
                            ) : messages.map((m, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`p-3 rounded-2xl max-w-[85%] text-xs shadow-sm relative ${m.sender === 'user' ? 'bg-[#005c4b] text-white rounded-tr-none' : 'bg-[#202c33] text-[#e9edef] rounded-tl-none'}`}>
                                        {m.type === 'card' && (
                                            <div className="mb-2 rounded-xl overflow-hidden border border-white/5 bg-slate-900">
                                                <img src={m.image} className="w-full h-24 object-cover" alt="" />
                                                <div className="p-2">
                                                    <p className="font-bold text-[10px]">{m.title}</p>
                                                    <p className="text-cyan-400 font-black text-xs">{m.price}</p>
                                                </div>
                                            </div>
                                        )}
                                        {m.type === 'lead' && (
                                            <div className="mb-2 p-3 rounded-xl border-l-4 border-cyan-500 bg-slate-900">
                                                <p className="font-bold text-[10px] mb-1">👤 {m.name}</p>
                                                <p className="text-slate-400 text-[9px] mb-2">{m.phone}</p>
                                                <div className="bg-white/5 p-2 rounded-lg text-[8px] uppercase tracking-widest text-slate-500">Interés: {m.interested}</div>
                                            </div>
                                        )}
                                        <p className="leading-relaxed">{m.text}</p>
                                        <p className="text-[8px] opacity-40 text-right mt-1">{m.timestamp}</p>
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-[#202c33] p-3 rounded-2xl rounded-tl-none flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}} />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
