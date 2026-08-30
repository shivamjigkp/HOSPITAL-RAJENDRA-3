import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Tv, 
  Droplets, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { SITE_CONFIG } from '../../data/demoHospitalData';

export const PeerlessFacilitiesSection: React.FC = () => {
  const facilityCards = [
    {
      icon: <Zap className="w-5 h-5 text-[#0F387A]" />,
      title: 'Holmium Laser Stone Lithotripsy',
      desc: 'Painless kidney stone dusting (PCNL / RIRS / URS).'
    },
    {
      icon: <Tv className="w-5 h-5 text-emerald-600" />,
      title: '3D Laparoscopic Surgical Suites',
      desc: 'High-definition 3D visualization for precision surgery.'
    },
    {
      icon: <Droplets className="w-5 h-5 text-blue-600" />,
      title: '24/7 Hemodialysis & Nephrology',
      desc: 'Dedicated dialysis machines with RO water systems.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#B90808]" />,
      title: 'Ayushman Bharat PM-JAY Desk',
      desc: '100% Cashless hospitalization for golden card holders.'
    }
  ];

  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left 6 Cols: Large High-Res Facility Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3] bg-slate-900 group">
              <img
                src="/gallery/urology-laser.png"
                alt="Holmium Laser Urology Workstation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F387A]/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Advanced Surgical Technology
                  </span>
                  <h4 className="text-lg font-bold">
                    Holmium Laser Urology &amp; 3D Laparoscopy Suite
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: 4 Feature Cards + Helpdesk Box */}
          <div className="lg:col-span-6 space-y-6">
            <PeerlessSectionTitle
              subtitle="Key Facilities"
              title="Facilities for Patients"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {facilityCards.map((f, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3 hover:border-slate-300 transition-all"
                >
                  <div className="p-2.5 rounded-xl bg-slate-100 shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#0F387A] leading-snug">
                      {f.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Helpdesk Callout Card */}
            <div className="bg-[#FFF6E0] p-4 sm:p-5 rounded-2xl border border-[#F0E0B0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-bold text-[#B90808] uppercase tracking-wider text-[11px] block">
                  Direct Admission &amp; Consultation Helpline:
                </span>
                <a href={`tel:${SITE_CONFIG.phone}`} className="text-base font-extrabold text-[#0F387A] hover:underline">
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#0F387A] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow shrink-0"
              >
                <span>Know More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
