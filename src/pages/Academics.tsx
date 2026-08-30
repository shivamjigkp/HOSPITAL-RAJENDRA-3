import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Building, 
  Users, 
  FileText, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { ACADEMIC_PROGRAMS, HOSPITAL_INFO } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

export const Academics: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Medical Education & Research
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Academic & DNB Post-Graduate Residency
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Fostering the next generation of compassionate clinicians, surgeons, and nurses through accredited NBEMS programs and high clinical exposure.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F387A]">
              B.K. Roy Research Centre & Academic Excellence
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Peerless Hospital & B.K. Roy Research Centre is recognized by the <strong>National Board of Examinations in Medical Sciences (NBEMS)</strong>, New Delhi, as a premier post-graduate teaching institute.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Residency candidates train directly under eminent senior consultants, gaining invaluable hands-on clinical acumen in multi-speciality ICUs, state-of-the-art Cath Labs, and high-volume modular operating suites.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <div className="text-2xl font-extrabold text-[#0F387A]">100%</div>
                <div className="text-xs text-slate-500">Nursing Campus Placement</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <div className="text-2xl font-extrabold text-[#00A8B5]">NBEMS</div>
                <div className="text-xs text-slate-500">National Accreditation</div>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80"
              alt="Medical Academics Peerless Hospital"
              className="rounded-3xl shadow-xl w-full h-[380px] object-cover"
            />
          </div>
        </div>

        {/* Programs List */}
        <div className="space-y-8">
          <SectionHeading
            badge="Accredited Programs"
            title="Available Post-Graduate & Nursing Seats"
            subtitle="All DNB admissions are conducted strictly through central online counseling conducted by the National Board of Examinations based on NEET-PG merit."
          />

          <div className="space-y-6">
            {ACADEMIC_PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0F387A] text-white">
                      {prog.code}
                    </span>
                    <span className="text-xs font-bold text-[#00A8B5] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                      {prog.type}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600">
                    Seats Available: <strong className="text-slate-900">{prog.seats} Seats</strong> • Duration: <strong className="text-slate-900">{prog.duration}</strong>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0F387A]">{prog.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{prog.description}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                  <strong className="text-slate-900">Eligibility & Admission:</strong> {prog.eligibility}
                </div>

                {/* Highlights */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">Program Highlights:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {prog.keyHighlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Inquiries Box */}
        <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-4 text-center max-w-3xl mx-auto">
          <GraduationCap className="w-12 h-12 text-[#00A8B5] mx-auto" />
          <h3 className="text-2xl font-bold">Academic Cell & Research Inquiries</h3>
          <p className="text-xs sm:text-sm text-slate-300">
            For academic queries regarding DNB clinical postings or Peerless College of Nursing admissions, contact our Academic Coordinator at:
          </p>
          <div className="pt-2 flex justify-center gap-6 text-sm font-semibold text-cyan-300">
            <span>Email: academics@peerlesshospital.com</span>
            <span>Tel: +91 33 4011 1222 (Ext: 1104)</span>
          </div>
        </div>
      </div>
    </div>
  );
};