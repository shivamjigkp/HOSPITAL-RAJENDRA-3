import React from 'react';
import { GraduationCap, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

export const AcademicsPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Medical Education & Research
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Academics & Clinical Fellowships
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Fostering the next generation of medical specialists through accredited residency, robotic surgical training, and nursing fellowships.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { code: "DNB-CARD", title: "Post-Doctorate Fellowship in Interventional Cardiology", duration: "2 Years", desc: "Comprehensive hands-on training in coronary angiography, primary PCI, structural heart, and TAVI procedures." },
            { code: "DNB-ROB", title: "Fellowship in Robotic Minimally Invasive Surgery", duration: "1 Year", desc: "Intensive training on 5th Gen Da Vinci robotic systems across urology, surgical oncology, and gynaecology." },
            { code: "DNB-NEURO", title: "Residency in Neurosciences & Endovascular Stroke", duration: "3 Years", desc: "Clinical management of acute ischemic stroke, mechanical thrombectomy, and micro-neurosurgery." },
            { code: "NURS-ICU", title: "Critical Care Nursing & ECMO Specialist Certification", duration: "1 Year", desc: "Advanced training for registered nurses in multi-disciplinary ICU hemodynamics and ventilator management." }
          ].map((prog, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#003B70] bg-slate-100 px-3 py-1 rounded-full">{prog.code}</span>
                <span className="text-xs font-semibold text-slate-500">Duration: {prog.duration}</span>
              </div>
              <h3 className="font-bold text-lg text-[#003B70]">{prog.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{prog.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};