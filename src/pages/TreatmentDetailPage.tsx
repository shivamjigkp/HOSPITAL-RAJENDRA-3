import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  CalendarCheck, 
  ShieldCheck, 
  ArrowLeft, 
  Stethoscope, 
  Cpu 
} from 'lucide-react';
import { SPECIALITIES, PROCEDURES, DOCTORS, SITE_CONFIG } from '../data/demoHospitalData';

interface TreatmentDetailPageProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const TreatmentDetailPage: React.FC<TreatmentDetailPageProps> = ({ onOpenAppointment }) => {
  const { slug } = useParams<{ slug: string }>();
  const allItems = [...SPECIALITIES, ...PROCEDURES];
  const item = allItems.find(i => i.slug === slug || i.id === slug);

  if (!item) {
    return <Navigate to="/treatments" replace />;
  }

  const relatedDoctors = DOCTORS.filter(d => d.specialityId === item.id);

  return (
    <div className="py-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Link to="/treatments" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28B8B2] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Specialities & Treatments</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Banner */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden bg-slate-900">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-[#003B70] shadow">
              {item.category} • Advanced Clinical Suite
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="bg-[#28B8B2]/15 text-[#1E9E98] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Centre of Excellence
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#003B70] leading-tight">
                {item.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.fullDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={() => onOpenAppointment(item.id)}
                className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Consultation for {item.title}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Procedures & Clinical Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-[#003B70]">Key Procedures & Interventions</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              {item.keyProcedures.map((proc, idx) => (
                <li key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#28B8B2] shrink-0" />
                  <span className="font-semibold">{proc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-[#003B70]">Clinical Technology & Advantages</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              {item.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-teal-50/50 border border-teal-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium text-slate-800">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specialists in this Field */}
        {relatedDoctors.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#003B70]">Senior Consultants in {item.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDoctors.map((doc) => (
                <div key={doc.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="flex items-center gap-4">
                    <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover object-top shrink-0" />
                    <div>
                      <Link to={`/doctors/${doc.slug}`}>
                        <h4 className="font-bold text-sm text-[#003B70] hover:text-[#28B8B2]">{doc.name}</h4>
                      </Link>
                      <div className="text-[11px] font-semibold text-[#28B8B2]">{doc.designation}</div>
                      <div className="text-[10px] text-slate-400">{doc.experienceYears}+ Years Exp</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <Link
                      to={`/doctors/${doc.slug}`}
                      className="py-2 bg-slate-100 hover:bg-slate-200 text-[#003B70] text-xs font-bold rounded-xl text-center"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => onOpenAppointment(doc.specialityId, doc.id)}
                      className="py-2 bg-[#F36B21] hover:bg-[#D95510] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Book OPD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};