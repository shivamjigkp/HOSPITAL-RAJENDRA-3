import React, { useState } from 'react';
import { FileText, Search, ShieldCheck, Download } from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

export const MyReportsPage: React.FC = () => {
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Digital Health Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Download Lab & Radiology Reports
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Access your secure medical test reports, discharge summaries, and prescription receipts online.
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6 text-center">
          <div className="w-14 h-14 bg-teal-50 text-[#28B8B2] rounded-2xl flex items-center justify-center mx-auto">
            <FileText className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-bold text-[#003B70]">Enter Registered Mobile Number</h3>

          {otpSent ? (
            <div className="space-y-4 text-xs">
              <p className="text-slate-600">Enter the 4-digit OTP sent to {mobile}:</p>
              <input type="text" maxLength={4} placeholder="••••" className="w-32 mx-auto text-center text-xl font-bold py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
              <button onClick={() => alert('Demo Portal: No active records found for test simulation.')} className="w-full py-3 bg-[#003B70] text-white font-bold rounded-xl uppercase">
                Verify & View Reports
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setOtpSent(true); }} className="space-y-4 text-xs">
              <input type="tel" required placeholder="+91 98765 43210" value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] text-sm" />
              <button type="submit" className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer">
                Send Verification OTP
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};