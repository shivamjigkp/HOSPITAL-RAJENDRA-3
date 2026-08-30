import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Trophy, 
  ShieldCheck, 
  Cpu, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { AWARDS } from '../../data/demoHospitalData';

const awardIconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-6 h-6 text-amber-500" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
  Cpu: <Cpu className="w-6 h-6 text-[#28B8B2]" />,
  Sparkles: <Sparkles className="w-6 h-6 text-indigo-500" />
};

export const AwardsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editable Hospital Accreditation / Award Badges */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AWARDS.map((aw) => (
              <div
                key={aw.id}
                className="bg-[#F8FAFC] p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center">
                    {awardIconMap[aw.iconName] || <Trophy className="w-6 h-6 text-amber-500" />}
                  </div>
                  <span className="text-xs font-extrabold text-[#003B70] bg-white px-2.5 py-1 rounded-xl border border-slate-200">
                    {aw.year}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-[#003B70] leading-snug">
                    {aw.title}
                  </h4>
                  <div className="text-[11px] font-semibold text-[#28B8B2] mt-0.5">
                    {aw.awardedBy}
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {aw.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Narrative & Quality Benchmarks */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#28B8B2] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              National Recognitions
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight">
              Awards & Accreditations
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              At Rajendra Hospital, clinical excellence is governed by rigorous standards of patient safety, zero-infection modular OTs, and evidence-based diagnostic protocols.
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Full NABH accreditation for clinical quality and patient safety.</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Empanelled under Ayushman Bharat PM-JAY for 100% cashless medical care.</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Purvanchal's recognized center of excellence for Holmium laser stone surgery and 3D laparoscopy.</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/awards"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors"
              >
                <span>View More Accreditations</span>
                <ArrowRight className="w-4 h-4 text-[#28B8B2]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};