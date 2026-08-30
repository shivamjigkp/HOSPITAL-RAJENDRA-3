import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, ArrowRight } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { SITE_CONFIG } from '../../data/demoHospitalData';

export const PeerlessAboutSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Full-width Hospital Premise Image Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[21/9] max-h-[460px] bg-slate-900">
          <img
            src="/gallery/hospital-premise.jpg"
            alt="Rajendra Hospital Gorakhpur Premise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F387A]/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
            <div className="text-white space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NABH Certified • Ayushman Bharat PM-JAY Empanelled</span>
              </span>
              <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                Rajendra Hospital, Gorakhpur
              </h3>
              <p className="text-xs sm:text-sm text-slate-200">
                100-Beded Multi-Speciality Center on Deoria Road, Near MMMUT Campus
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          
          {/* Left 5 Cols: Title & Call-to-action */}
          <div className="lg:col-span-5 space-y-4">
            <PeerlessSectionTitle
              subtitle="Welcome to Rajendra Hospital"
              title="Center of Advanced URO & Gyane Laparoscopy & Stone Management"
            />
            <p className="text-xs sm:text-sm font-semibold text-emerald-700">
              Trusted by over 150,000+ patients across Gorakhpur and Eastern Uttar Pradesh.
            </p>
            <div className="pt-2">
              <Link
                to="/hospitals"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F387A] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all transform hover:scale-105"
              >
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 7 Cols: Paragraphs */}
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              Rajendra Hospital is a premier 100-beded multi-speciality tertiary care institution established with the mission of bringing world-class laparoscopic surgery, laser urology, and maternal health to Purvanchal. Under the clinical leadership of <strong>Dr. Abhishek Yadav</strong> (MCh Urology) and <strong>Dr. Pramila Yadav</strong> (MS Obs &amp; Gynae), the hospital has set benchmarks in ethical, compassionate, and precise surgical excellence.
            </p>
            <p>
              Equipped with state-of-the-art <strong>Holmium Laser lithotripsy workstations</strong>, 3D high-definition modular laparoscopic theatres, a dedicated <strong>24/7 Hemodialysis Unit</strong>, Level-3 Neonatal Intensive Care Unit (NICU), and round-the-clock emergency trauma care, Rajendra Hospital delivers comprehensive healthcare under one roof.
            </p>
            <p className="font-semibold text-slate-800">
              As an empanelled partner under <strong>Ayushman Bharat (PM-JAY)</strong>, we are deeply committed to providing 100% cashless treatment and surgeries to eligible beneficiaries with zero compromise on quality.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
