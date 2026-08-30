import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  ArrowUp, 
  Siren, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/demoHospitalData';

interface FloatingElementsProps {
  onOpenEnquiry: () => void;
  onOpenAppointment: () => void;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({ onOpenEnquiry, onOpenAppointment }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. LEFT VERTICAL RED EMERGENCY TAB */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50">
        <a
          href={`tel:${SITE_CONFIG.emergencyPhone}`}
          className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-[11px] sm:text-xs tracking-widest uppercase py-3 px-2 rounded-r-2xl shadow-2xl flex items-center gap-1.5 transform hover:scale-105 transition-transform writing-mode-vertical border-y border-r border-red-400/50 cursor-pointer animate-emergency"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          <Siren className="w-4 h-4 text-amber-300 transform -rotate-90 shrink-0" />
          <span>EMERGENCY 24/7</span>
        </a>
      </div>

      {/* 2. RIGHT FLOATING ACTIONS (WhatsApp, Call, Quick Enquiry, Scroll to Top) */}
      <div className="fixed right-4 sm:right-6 bottom-6 z-50 flex flex-col items-end space-y-3">
        
        {/* Quick Enquiry / Call Back button */}
        <button
          onClick={onOpenEnquiry}
          className="px-3.5 py-2.5 bg-[#003B70] hover:bg-[#00274D] text-white rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105 border border-white/20 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-[#28B8B2]" />
          <span className="hidden sm:inline">Quick Enquiry / Call Back</span>
          <span className="sm:hidden">Enquiry</span>
        </button>

        {/* Floating Teal Call button */}
        <a
          href={`tel:${SITE_CONFIG.phone}`}
          className="px-3.5 py-2.5 bg-[#28B8B2] hover:bg-[#1E9E98] text-white rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold transition-transform hover:scale-105"
        >
          <Phone className="w-4 h-4 text-amber-100" />
          <span className="hidden sm:inline">{SITE_CONFIG.phone}</span>
          <span className="sm:hidden">Call 24/7</span>
        </a>

        {/* Floating WhatsApp button */}
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
          aria-label="Chat with Demo Hospital on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-white hover:bg-slate-100 text-slate-700 rounded-full shadow-lg border border-slate-200 flex items-center justify-center transition-all hover:-translate-y-1 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4 text-[#003B70]" />
          </button>
        )}
      </div>
    </>
  );
};