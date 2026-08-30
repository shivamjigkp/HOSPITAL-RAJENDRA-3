import React, { useState } from 'react';
import { 
  CheckCircle2, 
  CalendarCheck, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  HelpCircle,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { HEALTH_PACKAGES } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

interface HealthPackagesProps {
  onOpenAppointment: () => void;
}

export const HealthPackages: React.FC<HealthPackagesProps> = ({ onOpenAppointment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Popular', 'Cardiac', 'Women', 'Diabetic', 'Senior'];

  const filteredPackages = selectedCategory === 'All'
    ? HEALTH_PACKAGES
    : HEALTH_PACKAGES.filter(p => p.category === selectedCategory);

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Preventive Healthcare
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Comprehensive Health Check-up Packages
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Invest in your wellness today. Our tailored diagnostic screening panels detect silent heart ailments, diabetes risks, and organ disorders early.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#00A8B5] text-white shadow-lg scale-105'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                {cat === 'All' ? 'All Packages' : cat + ' Special'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8B5] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                    {pkg.category} Checkup
                  </span>
                  {pkg.badge && (
                    <span className="text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-slate-900 px-3 py-1 rounded-full shadow-sm">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#0F387A]">{pkg.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{pkg.tagline}</p>
                </div>

                {/* Price Bar */}
                <div className="flex items-baseline gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#0F387A]">
                    ₹{pkg.price.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-400 line-through">
                    ₹{pkg.originalPrice.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg">
                    {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% Discount
                  </div>
                </div>

                <div className="text-xs text-slate-500 font-medium">
                  <strong>Recommended for:</strong> {pkg.recommendedFor}
                </div>

                {/* Tests Categories */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-bold text-[#0F387A] uppercase tracking-wider">
                    Tests & Investigations ({pkg.testsCount}+ Parameters):
                  </div>
                  <div className="space-y-3">
                    {pkg.testsIncluded.map((group, idx) => (
                      <div key={idx} className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-100 space-y-1">
                        <div className="text-xs font-bold text-slate-800">{group.category}</div>
                        <p className="text-xs text-slate-600 leading-relaxed">{group.tests.join(' • ')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Consultations Included */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-bold text-[#0F387A] uppercase tracking-wider">
                    Consultations Included:
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {pkg.consultations.map((c, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-slate-100">
                <button
                  onClick={onOpenAppointment}
                  className="w-full py-3.5 rounded-xl bg-[#0F387A] hover:bg-[#00A8B5] text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book {pkg.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Guidelines & Preparation Instructions */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <FileCheck className="w-6 h-6 text-[#00A8B5]" />
            <h3 className="text-2xl font-bold text-[#0F387A]">Important Instructions for Health Checkups</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block">1. Overnight Fasting:</strong>
              <span>Please observe 10 to 12 hours of overnight fasting before arrival. You may drink plain water.</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block">2. Reporting Time:</strong>
              <span>Report at the Health Check-Up Desk (Ground Floor, Main Block) between 8:00 AM and 9:00 AM.</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block">3. Medication & Prescriptions:</strong>
              <span>Bring all your regular prescriptions and medical reports. Do not take morning diabetes medication before fasting blood draw.</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block">4. Dress Comfortably:</strong>
              <span>Wear loose two-piece clothing and comfortable footwear for TMT treadmill or ECG testing.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};