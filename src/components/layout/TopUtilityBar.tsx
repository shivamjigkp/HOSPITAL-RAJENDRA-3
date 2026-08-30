import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, Ambulance, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../data/demoHospitalData';

export const TopUtilityBar: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState('Gorakhpur');

  return (
    <div className="bg-[#0F387A] text-white text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-[#0D2E63] select-none">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        
        {/* Left: Contact Info (Phone, Email, Emergency, Ambulance) */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] sm:text-xs">
          
          {/* Main Hospital Phone */}
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="flex items-center gap-1.5 hover:text-cyan-300 font-medium transition-colors"
            title="Call Rajendra Hospital"
          >
            <div className="w-5 h-5 rounded-full border border-white/70 flex items-center justify-center shrink-0">
              <Phone className="w-2.5 h-2.5 text-white" />
            </div>
            <span>{SITE_CONFIG.phone}</span>
          </a>

          <div className="hidden md:block w-px h-3.5 bg-white/20" />

          {/* Email */}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hidden sm:flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            title="Email Rajendra Hospital"
          >
            <div className="w-5 h-5 rounded-full border border-white/70 flex items-center justify-center shrink-0">
              <Mail className="w-2.5 h-2.5 text-white" />
            </div>
            <span>{SITE_CONFIG.email}</span>
          </a>

          <div className="hidden lg:block w-px h-3.5 bg-white/20" />

          {/* Emergency & Ambulance */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.emergencyPhone}`}
              className="flex items-center gap-1.5 hover:text-rose-200 transition-colors"
            >
              <span className="font-semibold text-rose-300">Emergency :</span>
              <span className="font-bold">{SITE_CONFIG.emergencyPhone}</span>
            </a>

            <div className="w-px h-3.5 bg-white/20" />

            <a
              href={`tel:${SITE_CONFIG.emergencyPhone}`}
              className="flex items-center gap-1.5 hover:text-amber-200 transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                <Ambulance className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-amber-300">Ambulance :</span>
              <span className="font-bold">{SITE_CONFIG.emergencyPhone}</span>
            </a>
          </div>
        </div>

        {/* Right: Location Selector & Quick Book Appointment */}
        <div className="flex items-center gap-3 ml-auto text-[11px] sm:text-xs">
          
          {/* Location Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{selectedLocation}</span>
              <ChevronDown className="w-3 h-3 text-white/70" />
            </button>
            <div className="absolute right-0 top-full mt-1 w-44 bg-white text-slate-800 rounded-xl shadow-xl border border-slate-200 py-1 hidden group-hover:block z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                onClick={() => setSelectedLocation('Gorakhpur')}
                className="w-full text-left px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 flex items-center justify-between text-[#0F387A]"
              >
                <span>Gorakhpur (Main)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </button>
              <button
                onClick={() => setSelectedLocation('Deoria Road')}
                className="w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-slate-100 text-slate-600"
              >
                Deoria Road Campus
              </button>
            </div>
          </div>

          {/* Peerless Style Header Appointment CTA */}
          <Link
            to="/book-an-appointment"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#B90808] hover:bg-[#9B0707] text-white font-bold rounded-lg shadow-sm transition-all transform hover:scale-105"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Book an Appointment</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
