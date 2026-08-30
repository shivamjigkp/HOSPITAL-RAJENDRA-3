import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  ArrowRight, 
  ShieldCheck, 
  Activity 
} from 'lucide-react';
import { CLINICAL_STORIES } from '../../data/demoHospitalData';

export const ClinicalExcellenceSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#00274D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-700">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 bg-cyan-950 px-3.5 py-1 rounded-full border border-cyan-800">
              Surgical Breakthroughs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
              Clinical Excellence Stories
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
              Documenting rare medical breakthroughs, complex surgical interventions, and life-saving milestones.
            </p>
          </div>

          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#28B8B2] hover:underline"
          >
            <span>View All Clinical Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Case Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CLINICAL_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#28B8B2] text-[#00274D] px-2.5 py-0.5 rounded">
                      {story.speciality}
                    </span>
                    <h3 className="font-bold text-lg text-white mt-1 leading-snug">
                      {story.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-3 text-xs text-slate-300">
                  <p className="leading-relaxed">
                    {story.details}
                  </p>

                  <div className="p-3 bg-emerald-950/60 border border-emerald-500/30 rounded-xl text-emerald-300 font-semibold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span>{story.outcome}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1.5 font-bold text-xs text-[#28B8B2] hover:underline"
                >
                  <span>Read Full Surgical Protocol</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};