import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  FileCheck, 
  HeartPulse, 
  FlaskConical, 
  Home, 
  ShieldCheck,
  Droplets,
  Cpu,
  ShieldAlert,
  ArrowRight 
} from 'lucide-react';
import { QUICK_SERVICES } from '../../data/demoHospitalData';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6 text-[#10B981]" />,
  FileCheck: <FileCheck className="w-6 h-6 text-[#10B981]" />,
  HeartPulse: <HeartPulse className="w-6 h-6 text-[#F36B21]" />,
  FlaskConical: <FlaskConical className="w-6 h-6 text-[#10B981]" />,
  Home: <Home className="w-6 h-6 text-[#10B981]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#10B981]" />,
  Droplets: <Droplets className="w-6 h-6 text-[#003B70]" />,
  Cpu: <Cpu className="w-6 h-6 text-[#F36B21]" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-red-500" />
};

export const QuickServicesRow: React.FC = () => {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {QUICK_SERVICES.map((srv) => (
          <Link
            key={srv.id}
            to={srv.link}
            className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 group-hover:bg-[#003B70] transition-colors flex items-center justify-center">
                  {iconMap[srv.iconName] || <Globe className="w-6 h-6 text-[#28B8B2]" />}
                </div>
                {srv.badge && (
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {srv.badge}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-extrabold text-base text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-tight">
                  {srv.title}
                </h3>
                <div className="text-[11px] font-semibold text-[#28B8B2] mt-0.5">
                  {srv.tagline}
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {srv.desc}
              </p>
            </div>

            <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#003B70] group-hover:text-[#F36B21] transition-colors">
              <span>Explore Service</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};