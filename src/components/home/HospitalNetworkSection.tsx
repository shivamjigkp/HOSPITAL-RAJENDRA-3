import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building, 
  MapPin, 
  Star, 
  Bed, 
  ArrowRight, 
  PhoneCall, 
  ShieldCheck 
} from 'lucide-react';
import { HOSPITALS } from '../../data/demoHospitalData';

export const HospitalNetworkSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#F0F8FF] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-300/60">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
              Premier Healthcare Campus
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Our Hospital &amp; Medical Facilities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-1">
              Explore Rajendra Hospital's 100-bedded multi-speciality premises, modular laser OTs, 24/7 dialysis unit, and emergency ICU in Gorakhpur.
            </p>
          </div>

          <Link
            to="/hospitals/rajendra-hospital-gorakhpur"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors self-start md:self-auto"
          >
            <span>Explore Campus Profile</span>
            <ArrowRight className="w-4 h-4 text-[#10B981]" />
          </Link>
        </div>

        {/* Hospital Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOSPITALS.map((hosp) => (
            <div
              key={hosp.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Hospital Exterior Photo */}
                <div className="relative h-56 overflow-hidden bg-slate-900">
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

                {/* Body Details */}
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-lg text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-snug">
                    {hosp.name}
                  </h3>

                  <div className="flex items-start gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#F36B21] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{hosp.address}</span>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1 pt-2 border-t border-slate-100 text-xs text-slate-600">
                    {hosp.keyHighlights.slice(0, 2).map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Hospital CTA */}
              <div className="p-6 pt-0">
                <Link
                  to={`/hospitals/${hosp.slug}`}
                  className="w-full py-3 rounded-xl bg-[#003B70] hover:bg-[#28B8B2] text-white text-xs font-bold uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2"
                >
                  <span>View Hospital & Specialities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};