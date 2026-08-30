import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  PhoneCall, 
  CalendarCheck, 
  Menu, 
  X, 
  ChevronDown, 
  HeartHandshake, 
  Search, 
  Activity, 
  Award,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { HOSPITAL_INFO, NAV_ITEMS, DEPARTMENTS } from '../../data/hospitalData';

interface HeaderProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAppointment }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDeptDropdownOpen(false);
    setSearchOpen(false);
  }, [location]);

  const filteredDepts = DEPARTMENTS.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-8 sm:top-[33px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-200 shadow-sm">
      {/* Top Utility Branding Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl bg-gradient-to-br from-[#0F387A] via-[#1A54A8] to-[#00A8B5] p-2 shadow-md flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl sm:text-2xl text-[#0F387A] tracking-tight group-hover:text-[#1A54A8] transition-colors">
                PEERLESS
              </span>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase tracking-wider hidden xs:inline-block">
                Kolkata
              </span>
            </div>
            <p className="text-[11px] sm:text-xs font-medium text-slate-500 tracking-wide uppercase">
              Hospital & B.K. Roy Research Centre
            </p>
          </div>
        </Link>

        {/* Center/Right Desktop Quick Access Cards */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Emergency Card */}
          <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-lg">
            <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center animate-pulse">
              <PhoneCall className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-rose-800 uppercase tracking-wider">24x7 Emergency</div>
              <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="text-sm font-bold text-slate-900 hover:text-rose-600 transition-colors">
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>
          </div>

          {/* OPD Helpdesk */}
          <div className="flex items-center gap-3 bg-cyan-50/70 border border-cyan-100 px-3.5 py-1.5 rounded-lg">
            <div className="w-9 h-9 rounded-full bg-[#00A8B5] text-white flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-cyan-900 uppercase tracking-wider">OPD Helpdesk</div>
              <a href={`tel:${HOSPITAL_INFO.phone}`} className="text-sm font-bold text-slate-900 hover:text-[#00A8B5] transition-colors">
                {HOSPITAL_INFO.phone}
              </a>
            </div>
          </div>

          {/* Book Appointment CTA */}
          <button
            onClick={() => onOpenAppointment()}
            className="flex items-center gap-2 bg-gradient-to-r from-[#0F387A] to-[#00A8B5] hover:from-[#09234D] hover:to-[#008791] text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-cyan-300" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Action Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => onOpenAppointment()}
            className="flex items-center gap-1.5 bg-[#0F387A] text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Book OPD</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-[#0F387A] text-white hidden lg:block shadow-inner">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center space-x-1 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.href || (item.children && location.pathname.startsWith('/departments'));

              if (item.children) {
                return (
                  <li 
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setDeptDropdownOpen(true)}
                    onMouseLeave={() => setDeptDropdownOpen(false)}
                  >
                    <Link
                      to={item.href}
                      className={`flex items-center gap-1.5 px-4 py-3 hover:bg-[#1A54A8] transition-colors ${
                        isActive ? 'bg-[#1A54A8] text-cyan-300 font-semibold' : 'text-slate-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-4 h-4 text-cyan-300 group-hover:rotate-180 transition-transform duration-200" />
                    </Link>

                    {/* Mega Dropdown */}
                    <div 
                      className={`absolute left-0 top-full w-80 bg-white text-slate-800 rounded-b-xl shadow-2xl border border-slate-200 py-3 transition-all duration-200 z-50 ${
                        deptDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      <div className="px-4 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Centers of Excellence</span>
                        <Link to="/departments" className="text-xs font-semibold text-[#00A8B5] hover:underline">View All 35+</Link>
                      </div>
                      <div className="max-h-96 overflow-y-auto divide-y divide-slate-50">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.href}
                            className="block px-4 py-2.5 text-sm hover:bg-cyan-50/80 hover:text-[#0F387A] font-medium transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className={`block px-4 py-3 hover:bg-[#1A54A8] transition-colors ${
                      isActive ? 'bg-[#1A54A8] text-cyan-300 font-semibold shadow-inner' : 'text-slate-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Fast Search Button */}
          <div className="relative">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-900/60 hover:bg-blue-900 text-cyan-200 text-xs font-medium transition-colors border border-blue-700/50"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search Departments...</span>
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 text-slate-800 z-50 animate-in fade-in">
                <input
                  type="text"
                  placeholder="Search Cardiology, Knee, Liver..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A8B5]"
                  autoFocus
                />
                <div className="mt-2 max-h-56 overflow-y-auto space-y-1">
                  {filteredDepts.length > 0 ? (
                    filteredDepts.map(d => (
                      <Link
                        key={d.id}
                        to={`/departments/${d.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="block p-2 rounded-lg hover:bg-slate-100 text-xs text-slate-700 font-medium"
                      >
                        <div className="font-semibold text-[#0F387A]">{d.name}</div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">{d.shortDesc}</div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 p-2 text-center">No matching departments found</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl max-h-[80vh] overflow-y-auto p-4 z-50">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search services or departments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A8B5]"
            />
          </div>

          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 font-medium text-sm"
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-slate-200 space-y-3">
            <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-rose-700">24x7 Ambulance / Emergency</div>
                <div className="text-sm font-bold text-slate-900">{HOSPITAL_INFO.emergencyPhone}</div>
              </div>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="bg-rose-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
              >
                Call Now
              </a>
            </div>

            <button
              onClick={() => onOpenAppointment()}
              className="w-full py-3 bg-[#0F387A] text-white font-semibold rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <CalendarCheck className="w-4 h-4 text-cyan-300" />
              <span>Book Doctor Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};