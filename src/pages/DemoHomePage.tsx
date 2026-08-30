import React from 'react';
import { Home, Heart, Phone, ShieldCheck, Activity } from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

export const DemoHomePage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Healthcare at Your Doorstep
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Rajendra@Home Healthcare Services
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Bringing hospital-grade nursing, elderly companion care, post-surgical rehabilitation, and ICU equipment to your home.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Home Nursing & Dressing", desc: "Qualified nurses for wound dressing, injections, catheter care, and vital monitoring." },
            { title: "Home Physiotherapy", desc: "Post-joint replacement and neuro-stroke rehabilitation exercises by certified physiotherapists." },
            { title: "ICU Equipment Rental", desc: "Oxygen concentrators, ventilators, BiPAP/CPAP, and motorized hospital beds delivered home." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-[#28B8B2]">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-[#003B70]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};