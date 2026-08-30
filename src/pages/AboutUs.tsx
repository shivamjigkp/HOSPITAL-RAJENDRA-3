import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  Heart, 
  Target, 
  Eye, 
  Users, 
  Building, 
  Clock, 
  CheckCircle2,
  CalendarCheck
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

interface AboutUsProps {
  onOpenAppointment: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onOpenAppointment }) => {
  return (
    <div className="py-12 bg-white">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            About Our Institution
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Touching Lives with Clinical Excellence Since 1994
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Learn about the heritage, leadership, NABH quality protocols, and medical philosophy that defines Eastern India's beloved healthcare icon.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Heritage Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F387A]">
              Our Inception & Philanthropic Heritage
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong>{HOSPITAL_INFO.fullName}</strong> was established in 1994 with a profound vision to create a world-class, multi-disciplinary hospital in Kolkata that combines advanced global healthcare technology with deep human empathy.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Named after our visionary founder Dr. B.K. Roy, the institution has grown from a fledgling healthcare facility into a 400+ bed tertiary referral hub. Over three decades, we have remained true to our core creed: providing transparent, evidence-based, and cost-conscious medical care to every section of society.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#00A8B5] text-white flex items-center justify-center font-bold text-lg shrink-0">
                1994
              </div>
              <div>
                <div className="font-bold text-[#0F387A] text-sm">30+ Years of Relentless Service</div>
                <div className="text-xs text-slate-500">Over 1.5 Million satisfied patients healed across Eastern India.</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80"
              alt="Peerless Hospital Heritage"
              className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 hidden sm:block max-w-xs">
              <div className="flex items-center gap-3">
                <Building className="w-8 h-8 text-[#00A8B5]" />
                <div>
                  <div className="font-bold text-sm text-slate-900">400+ Indoor Beds</div>
                  <div className="text-xs text-slate-500">80+ Critical Care & ICU Stations</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#0F387A] text-white flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0F387A]">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To deliver compassionate, ethical, and high-quality tertiary healthcare backed by contemporary research, continuous clinical audits, and accessible patient care pathways.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-cyan-50/50 border border-cyan-200 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#00A8B5] text-white flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0F387A]">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To be the most trusted and preferred healthcare destination in Eastern India, renowned for clinical outcomes, medical education, and academic excellence.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0F387A]">Core Values</h3>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Patient-Centric Dignity</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Absolute Clinical Integrity</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Evidence-Based Medicine</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Continuous Academic Pursuit</li>
            </ul>
          </div>
        </div>

        {/* Accreditations & Quality Benchmarks */}
        <div className="bg-[#09234D] text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">Quality Assured</span>
            <h3 className="text-2xl sm:text-3xl font-bold">National Accreditations & Certifications</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our clinical protocols, biomedical safety, hospital infection control, and laboratory testing undergo regular audits by national bodies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOSPITAL_INFO.accreditations.map((acc, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md space-y-3">
                <ShieldCheck className="w-8 h-8 text-cyan-300" />
                <h4 className="font-bold text-base text-white">{acc.name}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{acc.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hospital CTA */}
        <div className="text-center space-y-4 pt-6">
          <h3 className="text-2xl font-bold text-[#0F387A]">Experience Compassionate Healing at Peerless Hospital</h3>
          <div className="flex justify-center gap-4">
            <button
              onClick={onOpenAppointment}
              className="px-8 py-3.5 rounded-xl bg-[#0F387A] hover:bg-[#09234D] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Book OPD Appointment
            </button>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors"
            >
              Contact Directory
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};