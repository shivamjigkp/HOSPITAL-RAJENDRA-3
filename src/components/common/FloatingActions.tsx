import React, { useState, useEffect } from 'react';
import { MessageCircle, PhoneCall, ArrowUp } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Scroll To Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-slate-800/80 hover:bg-slate-900 text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Emergency Call Floating Button */}
      <a
        href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
        className="pointer-events-auto flex items-center gap-2 bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-red-500/30 transition-all duration-200 hover:scale-105 group border-2 border-white/40"
      >
        <PhoneCall className="w-5 h-5 animate-bounce" />
        <span className="font-bold text-xs tracking-wide">Emergency: {HOSPITAL_INFO.emergencyPhone}</span>
      </a>

      {/* WhatsApp Chat Floating Button */}
      <a
        href={HOSPITAL_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all duration-200 hover:scale-105 group border-2 border-white/40"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-bold text-xs tracking-wide">WhatsApp Support</span>
      </a>
    </div>
  );
};