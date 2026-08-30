import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarCheck, 
  GraduationCap, 
  Clock, 
  MapPin, 
  ArrowRight,
  Sparkles,
  Award
} from 'lucide-react';
import { DOCTORS } from '../../data/hospitalData';
import { SectionHeading } from '../common/SectionHeading';

interface FeaturedDoctorsProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const FeaturedDoctors: React.FC<FeaturedDoctorsProps> = ({ onOpenAppointment }) => {
  const featuredDoctors = DOCTORS.filter(d => d.isFeatured).slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Distinguished Medical Faculty"
          title="Meet Our Leading Clinical Specialists"
          subtitle="Experienced department heads and consultants dedicated to clinical precision, research-backed therapies, and warm bedside care."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Portrait */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Experience Badge */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#0F387A] shadow">
                    {doc.experienceYears}+ Years Exp.
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8B5] block">
                    {doc.departmentName}
                  </span>
                  <h3 className="font-bold text-base text-[#0F387A] group-hover:text-[#1A54A8] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium line-clamp-1">
                    {doc.designation}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {doc.qualifications}
                  </p>

                  {/* Schedule Snippet */}
                  <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span className="font-medium truncate">{doc.opdSchedule[0]?.days || 'OPD By Appointment'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Action */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onOpenAppointment(doc.departmentId, doc.id)}
                  className="w-full py-2.5 rounded-xl bg-[#0F387A] hover:bg-[#00A8B5] text-white text-xs font-bold shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Doctors */}
        <div className="mt-12 text-center">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0F387A] px-6 py-3 rounded-xl font-bold text-sm transition-colors border border-slate-300"
          >
            <span>View All Doctors & OPD Schedules (160+)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};