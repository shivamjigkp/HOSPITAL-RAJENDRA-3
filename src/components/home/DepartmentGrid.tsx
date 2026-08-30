import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartPulse, 
  Bone, 
  Stethoscope, 
  Activity, 
  ShieldAlert, 
  Droplets, 
  Baby,
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { DEPARTMENTS } from '../../data/hospitalData';
import { SectionHeading } from '../common/SectionHeading';

const iconMap: Record<string, any> = {
  HeartPulse,
  Bone,
  Stethoscope,
  Activity,
  ShieldAlert,
  Droplets,
  Baby
};

export const DepartmentGrid: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Specialized Medical Centers"
          title="Centers of Clinical Excellence"
          subtitle="Explore our tertiary super-speciality departments equipped with world-class clinical talent, state-of-the-art diagnostic technology, and dedicated intensive care units."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEPARTMENTS.map((dept) => {
            const Icon = iconMap[dept.iconName] || Stethoscope;
            return (
              <div
                key={dept.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Department Thumbnail */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={dept.image}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    
                    {/* Floating Icon */}
                    <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white text-[#0F387A] flex items-center justify-center shadow-lg group-hover:bg-[#00A8B5] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>

                    {dept.emergencySupport && (
                      <span className="absolute top-3 right-3 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        24x7 Available
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="font-bold text-base text-[#0F387A] group-hover:text-[#00A8B5] transition-colors leading-snug">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {dept.shortDesc}
                    </p>

                    {/* Key Procedures Preview */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                        Key Procedures:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {dept.procedures.slice(0, 2).map((proc, i) => (
                          <span
                            key={i}
                            className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded"
                          >
                            {proc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-5 pt-0">
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="flex items-center justify-between w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-[#0F387A] text-[#0F387A] hover:text-white text-xs font-bold transition-colors group/btn"
                  >
                    <span>View Department Details</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Departments CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 bg-[#0F387A] hover:bg-[#09234D] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all hover:scale-105"
          >
            <span>Explore All 35+ Clinical Specialties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};