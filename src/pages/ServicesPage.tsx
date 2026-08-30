import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  FileCheck, 
  HeartPulse, 
  FlaskConical, 
  Home, 
  ArrowRight, 
  PhoneCall 
} from 'lucide-react';
import { QUICK_SERVICES, SITE_CONFIG } from '../data/demoHospitalData';

export const ServicesPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Comprehensive Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Patient Healthcare Services
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            From international medical travel coordination and preventive health packages to doorstep diagnostic testing and home nursing.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {QUICK_SERVICES.map((srv) => (
            <div key={srv.id} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase text-[#28B8B2] bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                  {srv.badge}
                </span>
                <h3 className="text-xl font-bold text-[#003B70]">{srv.title}</h3>
                <div className="text-xs font-semibold text-[#28B8B2]">{srv.tagline}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{srv.desc}</p>
              </div>

              <Link
                to={srv.link}
                className="w-full py-3 bg-[#003B70] hover:bg-[#28B8B2] text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>Access Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};