import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  CalendarCheck, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { HEALTH_PACKAGES } from '../../data/hospitalData';
import { SectionHeading } from '../common/SectionHeading';

interface HealthPackagesPreviewProps {
  onOpenAppointment: () => void;
}

export const HealthPackagesPreview: React.FC<HealthPackagesPreviewProps> = ({ onOpenAppointment }) => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Preventive Wellness"
          title="Customized Health Check-up Packages"
          subtitle="Early screening is the most powerful shield against silent lifestyle illnesses. Choose from our curated wellness packages backed by automated pathology and senior doctor reviews."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HEALTH_PACKAGES.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-md hover:shadow-2xl border ${
                pkg.badge === 'Most Popular' 
                  ? 'bg-white border-[#00A8B5] ring-2 ring-[#00A8B5]/30' 
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8B5] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                    {pkg.category} Package
                  </span>
                  {pkg.badge && (
                    <span className="text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-slate-900 px-3 py-1 rounded-full shadow-sm">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0F387A]">{pkg.name}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{pkg.tagline}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 py-2 border-y border-slate-100">
                  <div className="text-3xl font-extrabold text-[#0F387A]">
                    ₹{pkg.price.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-400 line-through">
                    ₹{pkg.originalPrice.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Save {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}%
                  </div>
                </div>

                {/* Tests Summary */}
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#00A8B5]" />
                    <span>Includes {pkg.testsCount}+ Critical Diagnostic Tests:</span>
                  </div>
                  <ul className="space-y-1.5 pl-2">
                    {pkg.testsIncluded.slice(0, 3).map((group, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1"><strong>{group.category}:</strong> {group.tests.join(', ')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-100 space-y-2">
                <button
                  onClick={() => onOpenAppointment()}
                  className="w-full py-3 rounded-xl bg-[#0F387A] hover:bg-[#00A8B5] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book This Package</span>
                </button>
                <Link
                  to="/health-packages"
                  className="block text-center text-xs font-semibold text-[#00A8B5] hover:underline pt-1"
                >
                  View Complete Test Breakdown &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};