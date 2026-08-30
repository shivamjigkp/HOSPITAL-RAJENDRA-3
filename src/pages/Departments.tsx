import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartPulse, 
  Bone, 
  Stethoscope, 
  Activity, 
  ShieldAlert, 
  Droplets, 
  Baby,
  Search,
  ChevronRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { DEPARTMENTS } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

const iconMap: Record<string, any> = {
  HeartPulse,
  Bone,
  Stethoscope,
  Activity,
  ShieldAlert,
  Droplets,
  Baby
};

export const Departments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepts = DEPARTMENTS.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.procedures.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            35+ Clinical Specialties
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Centers of Clinical Excellence
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Discover our comprehensive spectrum of tertiary care medical disciplines, advanced diagnostic suites, and super-specialist consultations.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search by department, procedure, or symptom (e.g. Angioplasty, Knee, Liver)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white text-slate-800 text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-[#00A8B5]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredDepts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <Stethoscope className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-700">No matching department found</h3>
            <p className="text-xs text-slate-500">Try searching for generic terms like "Heart", "Joint", "Endoscopy", or "ICU".</p>
            <button
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 rounded-lg bg-[#0F387A] text-white text-xs font-semibold"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDepts.map((dept) => {
              const Icon = iconMap[dept.iconName] || Stethoscope;
              return (
                <div
                  key={dept.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={dept.image}
                        alt={dept.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white text-[#0F387A] flex items-center justify-center shadow-lg group-hover:bg-[#00A8B5] group-hover:text-white transition-colors">
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>

                      {dept.emergencySupport && (
                        <span className="absolute top-4 right-4 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                          24x7 Emergency
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-3">
                      <h3 className="font-bold text-lg text-[#0F387A] group-hover:text-[#00A8B5] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {dept.shortDesc}
                      </p>

                      <div className="pt-3 border-t border-slate-100">
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Key Treatments:
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700">
                          {dept.procedures.slice(0, 3).map((p, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00A8B5]" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-6 pt-0">
                    <Link
                      to={`/departments/${dept.slug}`}
                      className="flex items-center justify-between w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-[#0F387A] text-[#0F387A] hover:text-white text-xs font-bold transition-colors group/btn"
                    >
                      <span>Explore Department & Doctors</span>
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};