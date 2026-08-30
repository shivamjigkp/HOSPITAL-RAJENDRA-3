import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Building, 
  MapPin, 
  Phone, 
  Star, 
  Bed, 
  ShieldCheck, 
  CalendarCheck, 
  Clock, 
  ArrowLeft,
  Activity,
  Award
} from 'lucide-react';
import { HOSPITALS, DOCTORS, SITE_CONFIG } from '../data/demoHospitalData';

interface HospitalDetailPageProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const HospitalDetailPage: React.FC<HospitalDetailPageProps> = ({ onOpenAppointment }) => {
  const { slug } = useParams<{ slug: string }>();
  const hospital = HOSPITALS.find(h => h.slug === slug || h.id === slug);

  if (!hospital) {
    return <Navigate to="/hospitals" replace />;
  }

  const hospitalDoctors = DOCTORS.filter(d => d.hospitalLocationId === hospital.id || d.state === hospital.state);

  return (
    <div className="py-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Link to="/hospitals" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28B8B2] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Hospital Locations</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hospital Hero Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden bg-slate-900">
            <img
              src={hospital.image}
              alt={hospital.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-[#003B70] shadow">
              {hospital.beds} • 24x7 Emergency Trauma Unit
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="bg-[#28B8B2]/15 text-[#1E9E98] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {hospital.state} Campus
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#003B70] leading-tight">
                {hospital.name}
              </h1>

              <div className="flex items-center gap-2 text-xs font-bold text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{hospital.rating} Rating ({hospital.reviewsCount} verified patient reviews)</span>
              </div>

              <div className="space-y-2 text-xs text-slate-600 pt-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                  <span>{hospital.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#28B8B2] shrink-0" />
                  <span>Direct Desk: {hospital.phone}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => onOpenAppointment()}
                className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Appointment at this Campus</span>
              </button>

              <a
                href={`tel:${hospital.emergencyPhone}`}
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-colors flex items-center justify-center gap-2"
              >
                <span>Call Emergency: {hospital.emergencyPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Highlights & Key Features */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-[#003B70]">Campus Clinical Infrastructure & Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hospital.keyHighlights.map((hl, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-800">{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Doctors at this Hospital */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h3 className="text-2xl font-bold text-[#003B70]">Specialists at this Hospital</h3>
            <Link to="/doctors" className="text-xs font-bold text-[#28B8B2] hover:underline">
              View All Doctors &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hospitalDoctors.map((doc) => (
              <div key={doc.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover object-top shrink-0" />
                  <div>
                    <Link to={`/doctors/${doc.slug}`}>
                      <h4 className="font-bold text-sm text-[#003B70] hover:text-[#28B8B2]">{doc.name}</h4>
                    </Link>
                    <div className="text-[11px] font-semibold text-[#28B8B2]">{doc.speciality}</div>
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
      </div>
    </div>
  );
};