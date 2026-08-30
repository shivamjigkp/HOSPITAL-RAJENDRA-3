import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Award, 
  Users, 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  ArrowRight
} from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

export const ExcellenceOverview: React.FC = () => {
  const stats = [
    { label: "Indoor Inpatient Beds", value: HOSPITAL_INFO.bedCount, icon: Building2, desc: "Modular ICUs & Suites" },
    { label: "Super Specialties", value: HOSPITAL_INFO.specialtiesCount, icon: Award, desc: "Tertiary Care Clinical Wings" },
    { label: "Full-Time Consultants", value: HOSPITAL_INFO.doctorCount, icon: Users, desc: "Distinguished Medical Faculty" },
    { label: "Surgeries Completed", value: HOSPITAL_INFO.surgeriesDone, icon: HeartHandshake, desc: "High Success Clinical Rate" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Collage & Badges */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
                alt="Peerless Hospital Building Kolkata"
                className="w-full h-[400px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09234D]/80 via-transparent to-transparent" />
            </div>

            {/* Overlapping Badge Card */}
            <div className="absolute -bottom-8 sm:-bottom-10 -right-2 sm:-right-6 bg-[#0F387A] text-white p-6 rounded-2xl shadow-2xl border border-blue-400/30 max-w-xs space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00A8B5] flex items-center justify-center font-bold text-white text-lg">
                  30+
                </div>
                <div>
                  <div className="font-bold text-sm leading-tight">Years of Clinical Trust</div>
                  <div className="text-[11px] text-cyan-200">Established 1994, Kolkata</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-normal pt-1">
                Founded with a philanthropic vision to deliver ethical, state-of-the-art multi-speciality treatment.
              </p>
            </div>

            {/* Accreditation Seal floating badge */}
            <div className="absolute -top-4 -left-2 sm:-left-6 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
              <div>
                <div className="text-xs font-bold text-slate-900">NABH & NABL</div>
                <div className="text-[10px] text-slate-500 font-medium">Dual Accredited Excellence</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Key Strengths */}
          <div className="space-y-6 lg:pl-4">
            <div>
              <span className="inline-block bg-cyan-100 text-[#008791] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3">
                About Peerless Hospital
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F387A] tracking-tight leading-tight">
                Touching Lives with Clinical Excellence and Compassion
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Situated in the serene green environs of Panchasayar, Garia in Kolkata, <strong>{HOSPITAL_INFO.fullName}</strong> is a benchmark 400-bed tertiary care healthcare destination. We bring together distinguished clinicians, advanced diagnostic imaging, laminar airflow operation suites, and patient-first compassionate nursing.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "24x7 Digital Flat-Panel Cardiac Cath Lab",
                "NABH & NABL Quality Accreditations",
                "Eastern India's Premier GI Endoscopy Hub",
                "Computer Navigated & Robotic Orthopaedics",
                "Level 3 Tertiary Neonatal ICU (NICU)",
                "Recognized NBE Post-Graduate DNB Training"
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Read More Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#0F387A] hover:bg-[#09234D] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all hover:scale-105"
              >
                <span>Read Hospital Heritage</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                <span>DNB Medical Academics</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Stat Highlights Grid */}
        <div className="mt-20 pt-12 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center hover:bg-cyan-50/50 hover:border-cyan-200 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-[#00A8B5]/10 text-[#00A8B5] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0F387A] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-800 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {stat.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};