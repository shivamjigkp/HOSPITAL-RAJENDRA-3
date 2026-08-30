import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  ShieldCheck, 
  HeartPulse, 
  CreditCard, 
  Pill, 
  GraduationCap,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { HOSPITAL_FEATURES } from '../../data/hospitalData';
import { SectionHeading } from '../common/SectionHeading';

const featureIconMap: Record<string, any> = {
  Activity,
  ShieldCheck,
  HeartPulse,
  CreditCard,
  Pill,
  GraduationCap
};

export const SpecialFacilities: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0F387A] to-[#09234D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block bg-[#00A8B5]/25 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2.5 border border-[#00A8B5]/40">
            Why Choose Peerless Hospital
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Advanced Infrastructure, Trusted Medical Pioneers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            From round-the-clock emergency catheterization to zero-compromise post-graduate academic research, discover what makes Peerless Hospital Kolkata's preferred healthcare home.
          </p>
        </div>

        {/* 6 Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOSPITAL_FEATURES.map((feat, idx) => {
            const Icon = featureIconMap[feat.icon] || Activity;
            return (
              <div
                key={idx}
                className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A8B5] to-[#1A54A8] text-white flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#00A8B5]/20 via-[#00A8B5]/10 to-transparent border border-[#00A8B5]/40 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">Need Urgent Ambulance or Trauma Admission?</h4>
            <p className="text-xs sm:text-sm text-cyan-200">Our advanced life-support ambulances and triage specialists operate 24 hours every single day.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+913324622462"
              className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg hover:shadow-rose-600/30 transition-all"
            >
              Call Hotline: +91 33 2462 2462
            </a>
            <Link
              to="/gallery"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
            >
              Tour Campus Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};