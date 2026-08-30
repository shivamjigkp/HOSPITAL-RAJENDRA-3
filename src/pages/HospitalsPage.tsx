import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building, 
  MapPin, 
  Star, 
  Bed, 
  Phone, 
  ShieldCheck, 
  ArrowRight,
  Search
} from 'lucide-react';
import { HOSPITALS, SITE_CONFIG } from '../data/demoHospitalData';

export const HospitalsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('All');

  const filteredHospitals = HOSPITALS.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
                          h.city.toLowerCase().includes(search.toLowerCase());
    const matchesState = selectedState === 'All' || h.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="py-12 bg-slate-50">
      {/* Header Banner */}
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Network Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Hospital Network
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            100-Beded premier multi-speciality hospital in Gorakhpur with Holmium laser stone OT, 24/7 hemodialysis, NICU, and emergency trauma suites.
          </p>

          {/* Search & State Filter */}
          <div className="max-w-2xl mx-auto pt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search hospital facility or service..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-slate-800 text-xs focus:ring-2 focus:ring-[#10B981] focus:outline-none"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 rounded-2xl bg-white text-slate-800 text-xs font-semibold focus:ring-2 focus:ring-[#10B981] focus:outline-none"
            >
              <option value="All">All Facilities</option>
              <option value="Uttar Pradesh">Uttar Pradesh (Gorakhpur)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHospitals.map((hosp) => (
            <div
              key={hosp.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-slate-900">
                  <img
                    src={hosp.image}
                    alt={hosp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold text-amber-600 flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{hosp.rating} ({hosp.reviewsCount})</span>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-[#003B70]/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 shadow">
                    <Bed className="w-3.5 h-3.5 text-[#28B8B2]" />
                    <span>{hosp.beds}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-lg text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-snug">
                    {hosp.name}
                  </h3>

                  <div className="flex items-start gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#F36B21] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{hosp.address}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Key Super Specialities:</div>
                    <div className="flex flex-wrap gap-1">
                      {hosp.specialities.map((sp, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to={`/hospitals/${hosp.slug}`}
                  className="w-full py-3 rounded-xl bg-[#003B70] hover:bg-[#28B8B2] text-white text-xs font-bold uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2"
                >
                  <span>Explore Hospital Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};