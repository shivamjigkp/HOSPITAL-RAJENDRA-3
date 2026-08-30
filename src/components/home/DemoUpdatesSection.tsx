import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BellRing, 
  Calendar, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/demoHospitalData';

export const DemoUpdatesSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              News &amp; Community
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Hospital News &amp; Updates
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
              Stay updated with Rajendra Hospital's latest clinical achievements, health camps, and hospital updates.
            </p>
          </div>
        </div>

        {/* 3 Announcement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ANNOUNCEMENTS.map((ann) => (
            <div
              key={ann.id}
              className="bg-[#F8FAFC] rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#28B8B2] bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                    {ann.tag}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {ann.date}
                  </span>
                </div>

                <h3 className="font-bold text-base text-[#003B70] leading-snug">
                  {ann.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {ann.summary}
                </p>
              </div>

              <Link
                to={ann.link}
                className="font-bold text-xs text-[#003B70] hover:text-[#F36B21] transition-colors flex items-center gap-1 pt-2 border-t border-slate-200"
              >
                <span>Read Full Announcement</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};