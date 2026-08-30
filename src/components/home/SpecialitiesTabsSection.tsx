import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  ShieldAlert, 
  HeartPulse, 
  Bone, 
  Activity, 
  Droplets, 
  Stethoscope 
} from 'lucide-react';
import { SPECIALITIES, PROCEDURES } from '../../data/demoHospitalData';

export const SpecialitiesTabsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Specialities' | 'Procedures'>('Specialities');

  const itemsToDisplay = activeTab === 'Specialities' ? SPECIALITIES : PROCEDURES;

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              Centres of Clinical Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Departments &amp; Key Procedures
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
              Purvanchal's premier departments equipped with Holmium laser lithotripsy, 3D laparoscopic surgery, 24/7 hemodialysis, and emergency ICU.
            </p>
          </div>

          {/* Specialities vs Procedures Toggle Buttons */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('Specialities')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'Specialities'
                  ? 'bg-[#003B70] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Specialities ({SPECIALITIES.length})
            </button>
            <button
              onClick={() => setActiveTab('Procedures')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'Procedures'
                  ? 'bg-[#003B70] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Procedures ({PROCEDURES.length})
            </button>
          </div>
        </div>

        {/* Visual Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {itemsToDisplay.map((item) => (
            <Link
              key={item.id}
              to={`/treatments/${item.slug}`}
              className="group bg-[#F8FAFC] rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Card Top Image */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 right-3 bg-[#28B8B2] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                    {item.category}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-bold text-base text-white group-hover:text-cyan-200 transition-colors leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {item.shortDesc}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Key Procedures:</div>
                    <ul className="space-y-1 text-[11px] text-slate-700">
                      {item.keyProcedures.slice(0, 2).map((proc, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-1.5 truncate">
                          <CheckCircle2 className="w-3 h-3 text-[#28B8B2] shrink-0" />
                          <span className="truncate">{proc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom Arrow Link */}
              <div className="p-5 pt-0">
                <div className="w-full py-2.5 rounded-xl bg-white group-hover:bg-[#003B70] text-[#003B70] group-hover:text-white border border-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors">
                  <span>Explore Department</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center pt-4">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <span>View All 40+ Specialities & Surgeries</span>
            <ArrowRight className="w-4 h-4 text-[#28B8B2]" />
          </Link>
        </div>
      </div>
    </section>
  );
};