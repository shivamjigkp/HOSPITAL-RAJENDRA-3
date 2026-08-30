import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

export const LegalPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#003B70]">Privacy Policy & Terms of Service</h1>
          <p>
            Rajendra Hospital is dedicated to safeguarding patient health data under the Digital Personal Data Protection Act (DPDPA) and global medical governance guidelines.
          </p>
          <h3 className="text-lg font-bold text-[#003B70]">1. Collection of Health Records</h3>
          <p>All clinical diagnostic data, radiology images, and doctor consultation records are stored securely in compliance with NABH patient safety charters.</p>
          <h3 className="text-lg font-bold text-[#003B70]">2. Patient Consent</h3>
          <p>By scheduling consultations through Rajendra Hospital portals, patients consent to communication regarding appointment confirmations, lab results, and clinical coordination.</p>
        </div>
      </div>
    </div>
  );
};