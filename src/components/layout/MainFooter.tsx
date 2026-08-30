import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowUp,
  Award
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/demoHospitalData';
import { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../common/SocialIcons';

export const MainFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#00274D] text-white border-t border-slate-700">
      
      {/* 1. Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1 (4 cols): Brand Info & Accreditations */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Rajendra Hospital Logo"
                className="h-12 w-auto object-contain bg-white rounded-xl p-1"
              />
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight block">
                  RAJENDRA HOSPITAL
                </span>
                <span className="text-[11px] font-semibold text-emerald-400 block">
                  Center of Advanced URO &amp; Gyane Laparoscopy
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed">
              100-Beded Multi-Speciality Hospital in Gorakhpur providing advanced Holmium laser stone surgeries, 3D gynaecological laparoscopy, 24/7 hemodialysis, and emergency trauma care under the leadership of Dr. Abhishek Yadav.
            </p>

            {/* Accreditation Badges */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-emerald-300 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NABH Certified</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/20 text-amber-300 text-xs font-bold">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Ayushman Bharat (PM-JAY)</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              {[
                { icon: <FacebookIcon className="w-3.5 h-3.5" />, href: 'https://facebook.com' },
                { icon: <YoutubeIcon className="w-3.5 h-3.5" />, href: 'https://youtube.com' },
                { icon: <InstagramIcon className="w-3.5 h-3.5" />, href: 'https://instagram.com' },
                { icon: <TwitterIcon className="w-3.5 h-3.5" />, href: 'https://twitter.com' },
                { icon: <LinkedinIcon className="w-3.5 h-3.5" />, href: 'https://linkedin.com' }
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#B90808] text-white flex items-center justify-center transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 (3 cols): Patients Info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Patients Info
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link to="/doctors" className="hover:text-amber-300 transition-colors">Find a Doctor</Link></li>
              <li><Link to="/book-an-appointment" className="hover:text-amber-300 transition-colors">Online Appointment</Link></li>
              <li><Link to="/my-reports" className="hover:text-amber-300 transition-colors">Diagnostic Reports Download</Link></li>
              <li><Link to="/services" className="hover:text-amber-300 transition-colors">Inpatient &amp; Cashless TPA Desk</Link></li>
              <li><Link to="/international-patients" className="hover:text-amber-300 transition-colors">Ayushman Bharat PM-JAY</Link></li>
              <li><Link to="/testimonials" className="hover:text-amber-300 transition-colors">Patient Stories &amp; Testimonials</Link></li>
              <li><Link to="/emergency" className="hover:text-amber-300 transition-colors text-rose-300 font-bold">24/7 Emergency &amp; Trauma Guide</Link></li>
            </ul>
          </div>

          {/* Col 3 (2 cols): Centres of Excellence */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Departments
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><Link to="/treatments/urology" className="hover:text-amber-300 transition-colors">Laser Urology</Link></li>
              <li><Link to="/treatments/nephrology" className="hover:text-amber-300 transition-colors">Nephrology &amp; Dialysis</Link></li>
              <li><Link to="/treatments/obstetrics-gynaecology" className="hover:text-amber-300 transition-colors">Obs &amp; Gynaecology</Link></li>
              <li><Link to="/treatments/general-surgery" className="hover:text-amber-300 transition-colors">Laparoscopic Surgery</Link></li>
              <li><Link to="/treatments/medicine" className="hover:text-amber-300 transition-colors">Internal Medicine</Link></li>
              <li><Link to="/treatments/pediatrics-nicu" className="hover:text-amber-300 transition-colors">Pediatrics &amp; NICU</Link></li>
              <li><Link to="/demo-lab" className="hover:text-amber-300 transition-colors">Pathology Laboratory</Link></li>
            </ul>
          </div>

          {/* Col 4 (3 cols): Campus Directory */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider border-b border-slate-700 pb-2">
              Campus &amp; Helplines
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="font-bold text-white hover:text-amber-300">
                  {SITE_CONFIG.phone} (24/7 Helpline)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-amber-300">
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/book-an-appointment"
                className="w-full py-2.5 bg-[#B90808] hover:bg-[#9B0707] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow block text-center transition-colors"
              >
                Book OPD Appointment
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Bottom Copyright Bar */}
      <div className="bg-[#001D38] py-4 border-t border-slate-800 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Rajendra Hospital &amp; Research Centre. All Rights Reserved. (NABH Certified)
          </div>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
            <span>•</span>
            <button onClick={scrollToTop} className="hover:text-white flex items-center gap-1 cursor-pointer">
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};
