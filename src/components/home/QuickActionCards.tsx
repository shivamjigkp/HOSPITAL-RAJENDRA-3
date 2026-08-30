import React from 'react';
import { Link } from 'react-router-dom';
import { 
  PhoneCall, 
  CalendarCheck, 
  UserCheck, 
  ShieldCheck, 
  ArrowUpRight,
  HeartPulse,
  Clock,
  Sparkles
} from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface QuickActionCardsProps {
  onOpenAppointment: () => void;
}

export const QuickActionCards: React.FC<QuickActionCardsProps> = ({ onOpenAppointment }) => {
  const cards = [
    {
      title: "24/7 Emergency & Trauma",
      desc: "Instant medical response, cardiac resuscitation, and Level 1 trauma team ready round the clock.",
      highlight: "Hotline: " + HOSPITAL_INFO.emergencyPhone,
      icon: PhoneCall,
      action: () => window.location.href = `tel:${HOSPITAL_INFO.emergencyPhone}`,
      btnText: "Call Emergency",
      bgClass: "from-rose-600 to-rose-800 text-white",
      badge: "Emergency 24x7"
    },
    {
      title: "Book Doctor Appointment",
      desc: "Schedule outpatient consultation with 160+ experienced senior consultants across 35+ specialties.",
      highlight: "Instant SMS Confirmation",
      icon: CalendarCheck,
      action: () => onOpenAppointment(),
      btnText: "Book Appointment",
      bgClass: "from-[#0F387A] to-[#1A54A8] text-white",
      badge: "OPD Booking"
    },
    {
      title: "Find a Specialist Doctor",
      desc: "Search our experienced faculty of cardiologists, ortho surgeons, neurosurgeons, and oncologists.",
      highlight: "160+ Full-Time Specialists",
      icon: UserCheck,
      link: "/doctors",
      btnText: "Doctor Directory",
      bgClass: "from-[#00A8B5] to-[#008791] text-white",
      badge: "Specialist Team"
    },
    {
      title: "Preventive Health Check",
      desc: "Discounted comprehensive wellness packages with automated NABL pathology, 3T MRI, and physician review.",
      highlight: "Starting at ₹3,999",
      icon: HeartPulse,
      link: "/health-packages",
      btnText: "Explore Packages",
      bgClass: "from-slate-900 to-slate-950 text-white",
      badge: "Health Wellness"
    }
  ];

  return (
    <div className="relative -mt-16 sm:-mt-20 z-30 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl p-6 bg-gradient-to-br ${card.bgClass} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between border border-white/15 relative overflow-hidden group`}
            >
              {/* Subtle background icon watermark */}
              <Icon className="absolute -right-4 -bottom-4 w-28 h-28 opacity-10 group-hover:scale-110 transition-transform duration-300" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-md">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight text-white">
                  {card.title}
                </h3>

                <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                  {card.desc}
                </p>

                <div className="text-xs font-semibold text-cyan-200">
                  {card.highlight}
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-white/20 relative z-10">
                {card.link ? (
                  <Link
                    to={card.link}
                    className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-200 transition-colors"
                  >
                    <span>{card.btnText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={card.action}
                    className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    <span>{card.btnText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};