import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock, Ambulance } from 'lucide-react';
import { SITE_CONFIG, HOSPITALS } from '../data/demoHospitalData';

export const ContactUsPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact & 24/7 Helpline Directory
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Reach out to our emergency ambulance desk, general OPD appointments, or corporate office.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-600 text-white rounded-3xl p-6 shadow-lg space-y-2">
            <Ambulance className="w-8 h-8 text-amber-200" />
            <div className="text-xs font-bold uppercase tracking-wider text-rose-200">24x7 Emergency Line</div>
            <div className="text-xl font-extrabold">{SITE_CONFIG.emergencyPhone}</div>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <Phone className="w-8 h-8 text-[#003B70]" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Boardline / OPD Helpdesk</div>
            <div className="text-lg font-bold text-slate-900">{SITE_CONFIG.phone}</div>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
            <Mail className="w-8 h-8 text-[#28B8B2]" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Inquiries</div>
            <div className="text-sm font-bold text-slate-900">{SITE_CONFIG.email}</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl max-w-3xl mx-auto space-y-6">
          <h3 className="text-2xl font-bold text-[#003B70]">Send Us a Direct Message</h3>
          {sent ? (
            <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-bold text-emerald-900">Message Received!</h4>
              <p className="text-xs text-emerald-700">Thank you. Our patient relations team will respond within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                  <input type="text" required placeholder="e.g. Rahul Sharma" className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Phone *</label>
                  <input type="tel" required placeholder="+91 77030 82561" className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Message / Query *</label>
                <textarea rows={4} required placeholder="Write your inquiry..." className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
              </div>
              <button type="submit" className="w-full py-3.5 bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer">
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};