import React from 'react';
import { 
  HeartPulse, 
  CheckCircle2, 
  CalendarCheck, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

interface HealthCheckupPageProps {
  onOpenAppointment: () => void;
}

export const HealthCheckupPage: React.FC<HealthCheckupPageProps> = ({ onOpenAppointment }) => {
  const packages = [
    {
      title: "Comprehensive Whole Body Checkup",
      tagline: "Total organ health screening for adults",
      price: "₹4,999",
      original: "₹9,500",
      testsCount: "75+ Parameters",
      features: ["Complete Blood Count & ESR", "Lipid Profile & Liver Function", "Kidney Function & HbA1c", "2D Echo, TMT Treadmill & ECG", "Chest X-Ray & Ultrasound Abdomen", "Consultations: Physician & Cardiologist"]
    },
    {
      title: "Executive Cardiac Wellness Package",
      tagline: "Specialized non-invasive heart assessment",
      price: "₹3,499",
      original: "₹6,800",
      testsCount: "48+ Parameters",
      features: ["Advanced Lipid Subfractions", "High-Sensitivity CRP (hs-CRP)", "2D Color Doppler Echocardiography", "Computerized Treadmill Stress Test (TMT)", "Consultation with Senior Cardiologist"]
    },
    {
      title: "Women's Wellness & Cancer Screening",
      tagline: "Breast, cervical & hormonal screening panel",
      price: "₹3,999",
      original: "₹7,200",
      testsCount: "55+ Parameters",
      features: ["Bilateral Sonomammography / Mammogram", "Liquid Based Cytology Pap Smear", "Thyroid Profile (T3, T4, TSH)", "Bone Mineral Densitometry (DEXA)", "Consultation with Senior Gynaecologist"]
    }
  ];

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Preventive Wellness
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Preventive Health Checkup Packages
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Early diagnosis saves lives. Customized diagnostic screening panels for heart disease, diabetes, and organ disorders.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-[#28B8B2] bg-teal-50 px-3 py-1 rounded-full uppercase">
                  {pkg.testsCount}
                </span>
                <h3 className="text-xl font-bold text-[#003B70]">{pkg.title}</h3>
                <p className="text-xs text-slate-500">{pkg.tagline}</p>

                <div className="flex items-baseline gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-3xl font-extrabold text-[#003B70]">{pkg.price}</span>
                  <span className="text-xs text-slate-400 line-through">{pkg.original}</span>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-bold uppercase text-slate-400">Included Tests:</div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#28B8B2] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={onOpenAppointment}
                className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer transition-colors"
              >
                Book Package Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};