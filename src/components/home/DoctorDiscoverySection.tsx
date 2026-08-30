import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  CalendarCheck, 
  Clock, 
  ArrowRight, 
  Award, 
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { DOCTORS } from '../../data/demoHospitalData';

interface DoctorDiscoverySectionProps {
  onOpenAppointmentWithDoctor: (deptId?: string, doctorId?: string) => void;
}

export const DoctorDiscoverySection: React.FC<DoctorDiscoverySectionProps> = ({ onOpenAppointmentWithDoctor }) => {
  const [selectedState, setSelectedState] = useState<string>('All Locations');

  const locationTabs = [
    'All Locations',
    'Delhi NCR',
    'Maharashtra',
    'Punjab',
    'Uttar Pradesh',
    'Uttarakhand',
    'Odisha'
  ];

  const filteredDoctors = selectedState === 'All Locations'
    ? DOCTORS
    : DOCTORS.filter(d => d.state === selectedState);

  return (
    <section className="py-16 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              Senior Clinical Faculty
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Looking for an Expert Doctor?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
              Rajendra Hospital is home to highly qualified senior surgeons, urologists, gynaecologists, nephrologists, and physicians in Gorakhpur.
            </p>
          </div>

          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors self-start md:self-auto"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4 text-[#10B981]" />
          </Link>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.slice(0, 6).map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Image & Badge */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-[#003B70] shadow">
                    {doc.experienceYears}+ Years Experience
                  </div>

                  <div className="absolute top-4 right-4 bg-[#28B8B2] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                    {doc.state}
                  </div>
                </div>

                {/* Info Body */}
                <div className="p-6 space-y-3">
                  <Link to={`/doctors/${doc.slug}`}>
                    <h3 className="font-bold text-lg text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-snug">
                      {doc.name}
                    </h3>
                  </Link>
                  <div className="text-xs font-semibold text-[#28B8B2]">
                    {doc.designation}
                  </div>
                  <p className="text-xs text-slate-500 leading-snug line-clamp-2">
                    {doc.qualifications}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#F36B21] shrink-0" />
                    <span className="truncate">{doc.hospitalName}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1 text-xs text-slate-700">
                    <div className="font-bold text-[#003B70] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#28B8B2]" />
                      <span>OPD Schedule:</span>
                    </div>
                    <div className="text-[11px] text-slate-600">{doc.opdSchedule}</div>
                  </div>
                </div>
              </div>

              {/* Dual Action CTAs */}
              <div className="p-6 pt-0">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={`/doctors/${doc.slug}`}
                    className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#003B70] text-xs font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => onOpenAppointmentWithDoctor(doc.specialityId, doc.id)}
                    className="py-2.5 rounded-xl bg-[#F36B21] hover:bg-[#D95510] text-white text-xs font-bold uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>Book OPD</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};