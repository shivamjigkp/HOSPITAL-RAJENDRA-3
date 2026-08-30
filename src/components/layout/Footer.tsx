import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Ambulance, 
  ShieldCheck, 
  Heart, 
  Award, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  Clock
} from 'lucide-react';
import { HOSPITAL_INFO, DEPARTMENTS } from '../../data/hospitalData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#09234D] text-slate-300 pt-16 pb-8 border-t-4 border-[#00A8B5]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700/60">
          {/* Col 1: About & Accreditations */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl text-white tracking-tight">PEERLESS</span>
              <span className="bg-[#00A8B5] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide">HOSPITAL</span>
            </div>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Peerless Hospital & B.K. Roy Research Centre is a 400-bed premier tertiary care institution in Kolkata, committed to ethical, compassionate, and affordable clinical excellence since 1994.
            </p>
            
            {/* Accreditation Badges */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-cyan-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NABH Accredited Hospital</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-cyan-300 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>NABL Certified Diagnostic Lab</span>
              </div>
            </div>
          </div>

          {/* Col 2: Key Specialties */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-[#00A8B5] inline-block">
              Centers of Excellence
            </h4>
            <ul className="space-y-2 text-xs">
              {DEPARTMENTS.slice(0, 7).map((dept) => (
                <li key={dept.id}>
                  <Link 
                    to={`/departments/${dept.slug}`} 
                    className="hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-slate-300 group"
                  >
                    <ChevronRight className="w-3 h-3 text-[#00A8B5] group-hover:translate-x-0.5 transition-transform" />
                    <span>{dept.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/departments" className="text-cyan-400 font-semibold hover:underline inline-block pt-1">
                  View All Departments (35+) &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Patient & Academic Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-[#00A8B5] inline-block">
              Patient Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/appointment" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>Book OPD Doctor Appointment</span>
                </Link>
              </li>
              <li>
                <Link to="/health-packages" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>Preventive Health Packages</span>
                </Link>
              </li>
              <li>
                <Link to="/payments" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>Cashless TPA & Insurance Desk</span>
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>DNB Training & Nursing College</span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>Hospital Infrastructure & Gallery</span>
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>Health Articles & Medical Advice</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#00A8B5]" />
                  <span>About Founders & Leadership</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Emergency & Location */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-[#00A8B5] inline-block">
              24x7 Helpdesk & Campus
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{HOSPITAL_INFO.fullAddress}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Ambulance className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-amber-300 font-semibold uppercase">Emergency Helpline</div>
                  <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="font-bold text-white hover:text-cyan-300">
                    {HOSPITAL_INFO.emergencyPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Board Lines</div>
                  <a href={`tel:${HOSPITAL_INFO.phone}`} className="text-slate-200 hover:text-cyan-300">
                    {HOSPITAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-slate-200 hover:text-cyan-300">
                  {HOSPITAL_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300">Inpatient Visiting: 11:30 AM - 12:30 PM & 5:00 PM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {HOSPITAL_INFO.fullName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:underline">Privacy Policy</Link>
            <Link to="/about" className="hover:underline">Terms of Service</Link>
            <Link to="/contact" className="hover:underline">Contact Directory</Link>
            <a href="https://www.peerlesshospital.com" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
              Official Site <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};