import React from 'react';
import { Bell } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/demoHospitalData';

export const PeerlessUpdatesStrip: React.FC = () => {
  return (
    <section className="bg-[#EBF3FB] border-y border-[#D6E6F5] overflow-hidden select-none">
      <div className="flex items-stretch">
        
        {/* Left 'Updates' Badge */}
        <div className="bg-[#0F387A] text-white px-5 py-2.5 flex items-center gap-2 font-bold text-xs sm:text-sm shrink-0 shadow-md z-10">
          <Bell className="w-4 h-4 text-amber-300 animate-bounce" />
          <span>Updates</span>
        </div>

        {/* Marquee Ticker Content */}
        <div className="flex-1 overflow-hidden py-2.5 flex items-center">
          <div className="flex gap-8 whitespace-nowrap animate-marquee">
            {ANNOUNCEMENTS.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                <span className="w-2 h-2 rounded-full bg-[#B90808]" />
                <span className="font-bold text-[#B90808]">{item.tag}:</span>
                <span className="text-slate-700">{item.title}</span>
                <span className="text-slate-400 mx-3">•</span>
              </div>
            ))}
            {ANNOUNCEMENTS.map((item, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                <span className="w-2 h-2 rounded-full bg-[#B90808]" />
                <span className="font-bold text-[#B90808]">{item.tag}:</span>
                <span className="text-slate-700">{item.title}</span>
                <span className="text-slate-400 mx-3">•</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
