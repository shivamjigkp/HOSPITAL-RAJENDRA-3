import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';

export const PeerlessCaseStudySection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <PeerlessSectionTitle
          subtitle="Case Study"
          title="Case of the Month and Infocus"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Card: Case of the Month */}
          <Link
            to="/treatments/urology"
            className="group block rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
              <img
                src="/gallery/laparoscopy-ot.png"
                alt="Case of the Month"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="px-5 py-2.5 bg-[#0F387A]/90 backdrop-blur-sm text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  Read Case Details
                </span>
              </div>
              <div className="absolute top-4 left-4 bg-[#B90808] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                Urology Breakthrough
              </div>
            </div>

            <div className="p-6 text-center space-y-1.5">
              <h3 className="font-extrabold text-lg text-[#0F387A] group-hover:text-[#B90808] transition-colors">
                Case of the Month: Complex 32mm Staghorn Stone Removal
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2">
                Minimally invasive Holmium Laser PCNL performed by Dr. Abhishek Yadav resulting in complete stone clearance in under 45 minutes with next-day discharge.
              </p>
            </div>
          </Link>

          {/* Right Card: Infocus */}
          <Link
            to="/services"
            className="group block rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
              <img
                src="/gallery/ayushman-camp.jpg"
                alt="Infocus Free Health Camp"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="px-5 py-2.5 bg-[#0F387A]/90 backdrop-blur-sm text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  View Community Care
                </span>
              </div>
              <div className="absolute top-4 left-4 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                Community Infocus
              </div>
            </div>

            <div className="p-6 text-center space-y-1.5">
              <h3 className="font-extrabold text-lg text-[#0F387A] group-hover:text-[#B90808] transition-colors">
                Infocus: Free Rural Health Camps &amp; Ayushman PM-JAY
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2">
                Over 5,000+ villagers screened for kidney disease, diabetes, and hypertension with 100% cashless treatment under Ayushman Bharat scheme.
              </p>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
};
