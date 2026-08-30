import React from 'react';
import { 
  Globe, 
  Plane, 
  Languages, 
  Building, 
  Phone, 
  Mail, 
  CheckCircle2, 
  CalendarCheck 
} from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

interface InternationalPatientsPageProps {
  onOpenAppointment: () => void;
}

export const InternationalPatientsPage: React.FC<InternationalPatientsPageProps> = ({ onOpenAppointment }) => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Global Healthcare Lounge
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            International Patient Care
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Dedicated assistance for patients travelling to India with medical visa invitations, airport transfers, multi-lingual interpreters, and personalized dietary care.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 4 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Plane className="w-6 h-6 text-[#28B8B2]" />, title: "Medical Visa & Travel", desc: "Fast-track visa invitation letters within 24 hours and complimentary airport pickup." },
            { icon: <Languages className="w-6 h-6 text-[#F36B21]" />, title: "Language Interpreters", desc: "Dedicated translators for Arabic, Russian, French, Bengali, and Persian." },
            { icon: <Building className="w-6 h-6 text-[#28B8B2]" />, title: "Accommodation & Stay", desc: "Assistance with patient guest-houses and hotel suites near hospital campuses." },
            { icon: <Globe className="w-6 h-6 text-[#28B8B2]" />, title: "Tele-Consultation", desc: "Pre-arrival and post-discharge video follow-ups with primary surgeons." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center">{item.icon}</div>
              <h3 className="font-bold text-base text-[#003B70]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Global Desk Contact */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#003B70]">Speak with Our International Patient Relationship Manager</h3>
            <p className="text-xs sm:text-sm text-slate-600">Send your latest medical reports for a free clinical opinion and cost estimate.</p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-800">
              <span>Email: info@rajendrahospital.co.in</span>
              <span>WhatsApp: +91 77030 82561</span>
            </div>
          </div>

          <button
            onClick={onOpenAppointment}
            className="px-8 py-4 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl shrink-0 cursor-pointer"
          >
            Request Free Medical Quote
          </button>
        </div>
      </div>
    </div>
  );
};