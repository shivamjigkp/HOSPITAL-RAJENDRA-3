import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  Search, 
  Sparkles 
} from 'lucide-react';
import { SPECIALITIES, PROCEDURES } from '../data/demoHospitalData';

export const TreatmentsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const allItems = [...SPECIALITIES, ...PROCEDURES];

  const filteredItems = allItems.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero */}
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Centres of Excellence
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Specialities, Surgeries & Procedures
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Comprehensive surgical and medical disciplines powered by robotic technology, hybrid suites, and 24x7 critical care teams.
          </p>

          <div className="max-w-xl mx-auto pt-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search treatments (e.g. Robotic Surgery, TAVI, Kidney, Oncology)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-slate-800 text-xs focus:ring-2 focus:ring-[#28B8B2] focus:outline-none shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Link
              key={item.id}
              to={`/treatments/${item.slug}`}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-[#28B8B2] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                    {item.category}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg text-white group-hover:text-cyan-200 transition-colors leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {item.shortDesc}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Featured Procedures:</div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {item.keyProcedures.slice(0, 3).map((proc, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-1.5 truncate">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#28B8B2] shrink-0" />
                          <span className="truncate">{proc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="w-full py-3 rounded-xl bg-[#003B70] group-hover:bg-[#28B8B2] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow">
                  <span>Learn More & Consult</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};