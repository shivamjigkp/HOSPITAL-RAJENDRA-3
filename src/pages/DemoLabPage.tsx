import React, { useState } from 'react';
import { 
  FlaskConical, 
  Search, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Send 
} from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

export const DemoLabPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            NABL Accredited Diagnostics
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Rajendra Diagnostic &amp; Pathology Laboratory
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Automated biochemistry, haematology, clinical pathology, and digital diagnostic reports in Gorakhpur.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-6">
          <h3 className="text-2xl font-bold text-[#003B70]">Book Diagnostic Test / Sample Collection</h3>
          {submitted ? (
            <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-bold text-emerald-900">Sample Booking Confirmed!</h4>
              <p className="text-xs text-emerald-700">Our lab coordinator will contact you to confirm the time slot.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Name *</label>
                  <input type="text" required placeholder="Enter full name" className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Phone *</label>
                  <input type="tel" required placeholder="+91 77030 82561" className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Collection Address *</label>
                <textarea rows={2} required placeholder="House/Flat number, Street, Landmark, Pin code" className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
              </div>
              <button type="submit" className="w-full py-3.5 bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer">
                Confirm Home Collection Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};