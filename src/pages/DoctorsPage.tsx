import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  CalendarCheck, 
  Clock, 
  Stethoscope, 
  Filter,
  User,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { DOCTORS, SPECIALITIES, HOSPITALS, SITE_CONFIG } from '../data/demoHospitalData';

interface DoctorsPageProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({ onOpenAppointment }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || '';

  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesDept = selectedDept ? doc.specialityId === selectedDept : true;
    const matchesLoc = selectedLocation === 'All' || doc.state === selectedLocation;
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.speciality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualifications.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.procedures.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesLoc && matchesSearch;
  });

  const resetFilters = () => {
    setSelectedDept('');
    setSelectedLocation('All');
    setSearchQuery('');
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-[#00274D] text-white py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-transparent via-[#001D38]/40 to-[#001D38]/80 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Medical Faculty & Consultants
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Find & Consult Our Senior Specialists
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Purvanchal's renowned team of senior urologists, gynaecologists, surgeons, nephrologists, and physicians at Rajendra Hospital.
          </p>

          {/* 3-Part Real-Time Search & Filter Bar */}
          <div className="max-w-4xl mx-auto pt-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by doctor name, condition, or procedure..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-slate-800 text-xs shadow-lg focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              />
            </div>
            <div className="sm:col-span-3">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3 py-3 rounded-2xl bg-white text-slate-800 text-xs font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              >
                <option value="">-- All Departments --</option>
                {SPECIALITIES.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-3">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-3 rounded-2xl bg-white text-slate-800 text-xs font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              >
                <option value="All">-- Gorakhpur Campus --</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Results Header & Quick Reset */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="text-xs sm:text-sm font-semibold text-slate-700">
            Showing <strong className="text-[#003B70] text-base">{filteredDoctors.length}</strong> Verified Medical Consultants
          </div>

          {(selectedDept || selectedLocation !== 'All' || searchQuery) && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F36B21] hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* Doctor Cards Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  {/* Doctor Portrait Header */}
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-[#003B70] shadow flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#28B8B2]" />
                      <span>{doc.experienceYears}+ Years Exp</span>
                    </div>

                    <div className="absolute top-4 right-4 bg-[#28B8B2] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {doc.state}
                    </div>
                  </div>

                  {/* Doctor Information Body */}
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

                {/* 2 CTA Buttons: View Profile & Book Appointment */}
                <div className="p-6 pt-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/doctors/${doc.slug}`}
                      className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#003B70] text-xs font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => onOpenAppointment(doc.specialityId, doc.id)}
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
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-4 max-w-lg mx-auto">
            <User className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-[#003B70]">No Medical Specialists Found</h3>
            <p className="text-xs text-slate-500">
              We could not find any doctors matching your selected filters. Try searching with a different term or resetting the filters.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-xl bg-[#003B70] text-white font-bold text-xs uppercase tracking-wider"
            >
              Show All Doctors
            </button>
          </div>
        )}
      </div>
    </div>
  );
};