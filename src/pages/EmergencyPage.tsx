import React from 'react';
import { Siren, Phone, Ambulance, ShieldAlert, Clock, MapPin } from 'lucide-react';
import { SITE_CONFIG, HOSPITALS } from '../data/demoHospitalData';

export const EmergencyPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-gradient-to-r from-red-700 to-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-red-500/30 text-rose-200 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-red-400/40">
            Emergency 24x7 Response
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Emergency & Level-1 Trauma Services
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-200">
            Round-the-clock cardiac resuscitation, acute stroke thrombolysis, poly-trauma surgical suites, and advanced ACLS ambulance dispatch.
          </p>

          <div className="pt-4">
            <a
              href={`tel:${SITE_CONFIG.emergencyPhone}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm uppercase tracking-wider shadow-2xl animate-emergency"
            >
              <Phone className="w-5 h-5 text-amber-200" />
              <span>Call Emergency Hotline: {SITE_CONFIG.emergencyPhone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <ShieldAlert className="w-8 h-8 text-red-600" />
            <h3 className="font-bold text-lg text-[#003B70]">Door-to-Balloon &lt; 50 Mins</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Immediate emergency catheterization for acute myocardial infarction.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <Clock className="w-8 h-8 text-[#28B8B2]" />
            <h3 className="font-bold text-lg text-[#003B70]">24x7 Acute Stroke Rapid Action</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Emergency mechanical thrombectomy and CT perfusion angiography.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <Ambulance className="w-8 h-8 text-[#F36B21]" />
            <h3 className="font-bold text-lg text-[#003B70]">ACLS GPS-Tracked Fleet</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Equipped with transport ventilators, multipara monitors, and defibrillators.</p>
          </div>
        </div>
      </div>
    </div>
  );
};