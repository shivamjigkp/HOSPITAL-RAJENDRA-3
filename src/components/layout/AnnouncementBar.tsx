import React from 'react';
import { Phone, Ambulance, ShieldCheck, Clock, MapPin, Sparkles } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#09234D] text-slate-100 text-xs py-2 px-4 border-b border-blue-900/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Emergency & Helplines */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5 text-amber-300 font-semibold animate-pulse">
            <Ambulance className="w-3.5 h-3.5" />
            <span>24x7 Ambulance:</span>
            <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="hover:underline tracking-wide text-white">
              {HOSPITAL_INFO.emergencyPhone}
            </a>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Phone className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>General Inquiry:</span>
            <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-white transition-colors">
              {HOSPITAL_INFO.phone}
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Cashless TPA / Mediclaim Empaneled</span>
          </div>
        </div>

        {/* Right: Location & NABH Badge */}
        <div className="flex items-center gap-4 text-slate-300 ml-auto sm:ml-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>Emergency Open 24/7</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>Garia, Kolkata – 700094</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1 bg-[#00A8B5]/20 text-[#20C2CF] px-2 py-0.5 rounded-full border border-[#00A8B5]/30 font-medium">
            <Sparkles className="w-3 h-3" />
            <span>NABH & NABL</span>
          </div>
        </div>
      </div>
    </div>
  );
};