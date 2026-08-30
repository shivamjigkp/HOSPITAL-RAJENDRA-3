import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Award, 
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { DOCTORS, DEPARTMENTS } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

interface DoctorsProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onOpenAppointment }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || '';
  
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesDept = selectedDept ? doc.departmentId === selectedDept : true;
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specializations.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Distinguished Faculty
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Consult Our Senior Medical Specialists
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Over 160+ full-time medical consultants and surgical pioneers dedicated to patient-centric clinical excellence in Kolkata.
          </p>

          {/* Search & Filter Bar */}
          <div className="max-w-3xl mx-auto pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search by doctor name or condition (e.g. Dr. Roy, Angioplasty)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white text-slate-800 text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-[#00A8B5]"
              />
            </div>

            <div>
              <select
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value);
                  if (e.target.value) {
                    setSearchParams({ dept: e.target.value });
                  } else {
                    setSearchParams({});
                  }
                }}
                className="w-full px-4 py-3 rounded-2xl bg-white text-slate-800 text-sm font-medium shadow-xl focus:outline-none focus:ring-2 focus:ring-[#00A8B5]"
              >
                <option value="">-- All Specialties --</option>
                {DEPARTMENTS.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results Counter */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
          <div className="text-sm font-semibold text-slate-700">
            Showing <span className="text-[#0F387A] font-bold">{filteredDoctors.length}</span> Medical Consultants
          </div>
          {(selectedDept || searchQuery) && (
            <button
              onClick={() => {
                setSelectedDept('');
                setSearchQuery('');
                setSearchParams({});
              }}
              className="text-xs font-bold text-[#00A8B5] hover:underline"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <Stethoscope className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-700">No doctors match your search</h3>
            <p className="text-xs text-slate-500">Please try selecting a different specialty or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Image & Badge */}
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-[#0F387A] shadow">
                      {doc.experienceYears}+ Years Clinical Experience
                    </div>

                    <div className="absolute top-4 right-4 bg-[#00A8B5] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {doc.departmentName.split('&')[0]}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-bold text-lg text-[#0F387A] group-hover:text-[#1A54A8] transition-colors">
                      {doc.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#00A8B5]">
                      {doc.designation}
                    </div>
                    <p className="text-xs text-slate-500 leading-snug">
                      {doc.qualifications}
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-1">
                      {doc.about}
                    </p>

                    {/* Specializations */}
                    <div className="pt-3 border-t border-slate-100">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Key Clinical Focus:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {doc.specializations.map((spec, i) => (
                          <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* OPD Schedule Box */}
                    <div className="pt-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1 text-xs text-slate-700">
                      <div className="font-bold text-[#0F387A] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#00A8B5]" />
                        <span>OPD Schedule & Clinic:</span>
                      </div>
                      {doc.opdSchedule.map((sch, i) => (
                        <div key={i} className="text-[11px] flex justify-between text-slate-600">
                          <span>{sch.days}:</span>
                          <span className="font-medium text-slate-800">{sch.timing} ({sch.room})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking Button */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onOpenAppointment(doc.departmentId, doc.id)}
                    className="w-full py-3 rounded-xl bg-[#0F387A] hover:bg-[#00A8B5] text-white text-xs font-bold shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Appointment with {doc.name.split(' ')[1]}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};