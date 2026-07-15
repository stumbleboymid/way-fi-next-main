'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user already accepted
    const consent = localStorage.getItem('wayfi-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('wayfi-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('wayfi-cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-[100]"
        >
          <div className="glass border border-white/10 p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px] -z-10 group-hover:bg-cyan-500/10 transition-all duration-1000" />
            
            <div className="flex items-start gap-4">
              <div className="bg-cyan-500/10 p-3 rounded-2xl">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
              
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white mb-2 tracking-tight">Privacidad y Rastreo</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  Este sitio utiliza tecnologías de rastreo para mejorar tu experiencia. Puedes optar por aceptar o rechazar el uso de estas tecnologías.
                </p>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAccept}
                    className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black text-[11px] font-black uppercase tracking-widest py-3 rounded-xl transition-all hover:scale-[1.02] active:scale-95"
                  >
                    Aceptar Todo
                  </button>
                  <button
                    onClick={handleDecline}
                    className="px-4 py-3 border border-white/5 hover:border-white/20 text-zinc-500 hover:text-white text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all"
                  >
                    Rechazar
                  </button>
                </div>
              </div>

              <button 
                onClick={() => setIsVisible(false)}
                className="text-zinc-600 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
