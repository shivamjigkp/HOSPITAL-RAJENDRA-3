import React from 'react';
import { Trophy, ShieldCheck, Cpu, Sparkles } from 'lucide-react';
import { AWARDS } from '../data/demoHospitalData';

const awardIconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-8 h-8 text-amber-500" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
  Cpu: <Cpu className="w-8 h-8 text-[#28B8B2]" />,
  Sparkles: <Sparkles className="w-8 h-8 text-indigo-500" />
};

export const AwardsPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Recognitions & Benchmarks
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Awards & Accreditations
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Celebrating national benchmarks in patient safety, surgical innovations, and quality governance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AWARDS.map((aw) => (
            <div key={aw.id} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4 flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200">
                {awardIconMap[aw.iconName]}
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-[#28B8B2] bg-teal-50 px-2.5 py-0.5 rounded-full">{aw.year}</span>
                <h3 className="font-bold text-lg text-[#003B70]">{aw.title}</h3>
                <div className="text-xs font-semibold text-slate-500">{aw.awardedBy}</div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">{aw.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};