import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { DOCTORS } from '../../data/demoHospitalData';

interface PeerlessConsultantsSectionProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const PeerlessConsultantsSection: React.FC<PeerlessConsultantsSectionProps> = ({
  onOpenAppointment
}) => {
  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Row with View All Button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <PeerlessSectionTitle
            subtitle="Doctors"
            title="Our Consultants"
          />
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0F387A] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow self-start sm:self-auto transition-all transform hover:scale-105"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="bg-[#F8FAFC] rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Photo */}
                <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-900">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#0F387A] text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
                    {doc.experienceYears}+ Yrs Exp
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 text-center space-y-1.5">
                  <h3 className="font-extrabold text-sm text-[#0F387A] tracking-tight uppercase group-hover:text-[#B90808] transition-colors line-clamp-1">
                    {doc.name}
                  </h3>
                  <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider line-clamp-1">
                    {doc.speciality}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium line-clamp-1">
                    {doc.qualifications}
                  </p>
                  <div className="pt-2 text-[10px] text-slate-600 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3 text-[#B90808] shrink-0" />
                    <span className="truncate">{doc.opdSchedule}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-0 space-y-2">
                <Link
                  to={`/doctors/${doc.slug}`}
                  className="w-full py-2 bg-white hover:bg-slate-100 text-[#0F387A] border border-slate-300 font-bold text-xs rounded-xl block text-center transition-colors"
                >
                  View Details
                </Link>
                <button
                  onClick={() => onOpenAppointment(doc.specialityId, doc.id)}
                  className="w-full py-2 bg-[#B90808] hover:bg-[#9B0707] text-white font-bold text-xs rounded-xl block text-center transition-colors cursor-pointer"
                >
                  Book OPD
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
