import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Menu, 
  X, 
  CalendarCheck,
  Phone,
  ArrowRight
} from 'lucide-react';
import { SPECIALITIES, SITE_CONFIG } from '../../data/demoHospitalData';

interface NavbarProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
  onOpenEnquiry?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppointment, onOpenEnquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${
      isScrolled ? 'shadow-md border-b border-slate-200' : 'border-b border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22 gap-4">
          
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/logo.png"
              alt="Rajendra Hospital Logo"
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl text-[#0F387A] tracking-tight leading-none group-hover:text-[#B90808] transition-colors">
                RAJENDRA HOSPITAL
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 tracking-tight mt-0.5">
                Center of Advanced URO &amp; Gyane Laparoscopy
              </span>
              <span className="text-[9px] text-slate-500 hidden md:inline">
                100-Beded Multi-Speciality • Gorakhpur, UP (NABH Certified)
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-xs font-bold text-[#0F387A]">
            
            {/* 1. About Us Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-2.5 py-2 hover:text-[#B90808] transition-colors cursor-pointer">
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#B90808] transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-0 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 hidden group-hover:block z-50 animate-in fade-in zoom-in-95 duration-150">
                <Link to="/hospitals" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Hospital Overview &amp; Infrastructure
                </Link>
                <Link to="/academics" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Mission, Vision &amp; Quality Care
                </Link>
                <Link to="/doctors/dr-abhishek-yadav" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Managing Director's Profile
                </Link>
                <Link to="/awards" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  NABH &amp; Ayushman PM-JAY Empanelment
                </Link>
                <Link to="/gallery" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Photo &amp; Facility Gallery
                </Link>
              </div>
            </div>

            {/* 2. Patients Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('patients')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-2.5 py-2 hover:text-[#B90808] transition-colors cursor-pointer">
                <span>Patients</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#B90808] transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 hidden group-hover:block z-50 animate-in fade-in zoom-in-95 duration-150">
                <Link to="/book-an-appointment" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Book an OPD Appointment
                </Link>
                <Link to="/my-reports" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Online Diagnostic Reports
                </Link>
                <Link to="/international-patients" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Ayushman Bharat &amp; Cashless TPAs
                </Link>
                <Link to="/testimonials" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Patient Stories &amp; Testimonials
                </Link>
                <Link to="/emergency" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs font-bold text-red-600">
                  24/7 Emergency &amp; Trauma Guide
                </Link>
              </div>
            </div>

            {/* 3. Departments Mega Menu */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('depts')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-2.5 py-2 hover:text-[#B90808] transition-colors cursor-pointer">
                <span>Departments</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#B90808] transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-0 w-[720px] bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 hidden group-hover:block z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <span className="font-extrabold text-sm text-[#0F387A] uppercase tracking-wider">
                    Centres of Clinical Excellence
                  </span>
                  <Link to="/treatments" className="text-xs font-bold text-[#B90808] hover:underline flex items-center gap-1">
                    <span>View All Departments</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {SPECIALITIES.map((spec) => (
                    <Link
                      key={spec.id}
                      to={`/treatments/${spec.id}`}
                      className="p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all flex items-center gap-2.5 group/item"
                    >
                      <div className="w-7 h-7 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                        <img src={spec.image} alt={spec.title} className="w-5 h-5 object-contain" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-bold text-xs text-slate-800 group-hover/item:text-[#B90808] truncate">
                          {spec.title}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {spec.shortDesc}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-2.5 py-2 hover:text-[#B90808] transition-colors cursor-pointer">
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#B90808] transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-0 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 hidden group-hover:block z-50 animate-in fade-in zoom-in-95 duration-150">
                <Link to="/services" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  All Hospital Services
                </Link>
                <Link to="/demo-lab" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Pathology &amp; Diagnostic Lab
                </Link>
                <Link to="/health-checkup" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Preventive Health Checkups
                </Link>
                <Link to="/emergency" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  24/7 ICU &amp; Dialysis Unit
                </Link>
                <Link to="/demo-home" className="block px-4 py-2 hover:bg-slate-50 hover:text-[#B90808] text-xs">
                  Rajendra@Home Care
                </Link>
              </div>
            </div>

            {/* 5. Direct Nav Links */}
            <Link to="/doctors" className="px-2.5 py-2 hover:text-[#B90808] transition-colors">
              Our Doctors
            </Link>

            <Link to="/gallery" className="px-2.5 py-2 hover:text-[#B90808] transition-colors">
              Gallery
            </Link>

            <Link to="/blogs" className="px-2.5 py-2 hover:text-[#B90808] transition-colors">
              Blogs
            </Link>

            <Link to="/contact" className="px-2.5 py-2 hover:text-[#B90808] transition-colors">
              Contact Us
            </Link>
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenAppointment()}
              className="px-5 py-2.5 bg-[#B90808] hover:bg-[#9B0707] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenAppointment()}
              className="p-2 bg-[#B90808] text-white rounded-xl text-xs font-bold sm:hidden"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 text-[#0F387A] hover:bg-slate-200 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-6 space-y-4 max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1 text-sm font-bold text-[#0F387A]">
            <Link to="/" className="block py-2 border-b border-slate-100">Home</Link>
            <Link to="/hospitals" className="block py-2 border-b border-slate-100">About Rajendra Hospital</Link>
            <Link to="/doctors" className="block py-2 border-b border-slate-100">Our Doctors &amp; Specialists</Link>
            <Link to="/treatments" className="block py-2 border-b border-slate-100">Departments &amp; Laser Stone Care</Link>
            <Link to="/services" className="block py-2 border-b border-slate-100">Hospital Services &amp; 24/7 Dialysis</Link>
            <Link to="/gallery" className="block py-2 border-b border-slate-100">Photo &amp; Facility Gallery</Link>
            <Link to="/testimonials" className="block py-2 border-b border-slate-100">Patient Stories</Link>
            <Link to="/blogs" className="block py-2 border-b border-slate-100">Health Blogs</Link>
            <Link to="/contact" className="block py-2 border-b border-slate-100">Contact &amp; 24/7 Helpline</Link>
          </div>

          <div className="pt-4 space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAppointment(); }}
              className="w-full py-3 bg-[#B90808] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow text-center block"
            >
              Book an Appointment
            </button>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="w-full py-3 bg-[#0F387A] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Helpline: {SITE_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
