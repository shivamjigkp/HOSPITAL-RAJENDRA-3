import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  CalendarCheck, 
  Siren, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  HeartPulse
} from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';

interface PeerlessPatientServicesSectionProps {
  onOpenAppointment: () => void;
}

export const PeerlessPatientServicesSection: React.FC<PeerlessPatientServicesSectionProps> = ({
  onOpenAppointment
}) => {
  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <PeerlessSectionTitle
          subtitle="Why Choose Us"
          title="Patient Services"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Patient Info */}
          <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0F387A] flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-extrabold text-[#0F387A] tracking-tight">
                Patient Info
              </h3>

              <div className="text-xs text-slate-600 leading-relaxed space-y-1.5">
                <div>
                  <Link to="/hospitals" className="hover:text-[#B90808] hover:underline font-semibold text-slate-800">
                    Patient Guide &amp; Admission
                  </Link>,{' '}
                  <Link to="/international-patients" className="hover:text-[#B90808] hover:underline font-semibold text-slate-800">
                    Ayushman Bharat (PM-JAY)
                  </Link>,{' '}
                  <Link to="/services" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Inpatient Cashless Desk
                  </Link>,{' '}
                  <Link to="/my-reports" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Reports Download
                  </Link>,{' '}
                  <Link to="/awards" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Empanelled TPAs &amp; Insurances
                  </Link>.
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80 mt-6">
              <Link
                to="/services"
                className="text-xs font-bold text-[#0F387A] hover:text-[#B90808] flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
              >
                <span>Explore Patient Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B90808]" />
              </Link>
            </div>
          </div>

          {/* Card 2: Appointments */}
          <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CalendarCheck className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-extrabold text-[#0F387A] tracking-tight">
                Appointments
              </h3>

              <div className="text-xs text-slate-600 leading-relaxed space-y-1.5">
                <div>
                  <Link to="/book-an-appointment" className="hover:text-[#B90808] hover:underline font-semibold text-slate-800">
                    Online Doctor Appointment
                  </Link>,{' '}
                  <Link to="/doctors" className="hover:text-[#B90808] hover:underline font-semibold text-slate-800">
                    Doctor OPD Timings
                  </Link>,{' '}
                  <Link to="/emergency" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Emergency Consultation
                  </Link>,{' '}
                  <a href="tel:+917703082561" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Appointment by Phone (+91 77030 82561)
                  </a>.
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80 mt-6">
              <button
                onClick={onOpenAppointment}
                className="text-xs font-bold text-[#0F387A] hover:text-[#B90808] flex items-center gap-1.5 group-hover:translate-x-1 transition-all cursor-pointer"
              >
                <span>Book Consultant Appointment</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B90808]" />
              </button>
            </div>
          </div>

          {/* Card 3: 24/7 Services */}
          <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Siren className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-extrabold text-[#0F387A] tracking-tight">
                24/7 Services
              </h3>

              <div className="text-xs text-slate-600 leading-relaxed space-y-1.5">
                <div>
                  <Link to="/emergency" className="hover:text-[#B90808] hover:underline font-semibold text-rose-600">
                    Emergency &amp; Trauma Care
                  </Link>,{' '}
                  <Link to="/services" className="hover:text-[#B90808] hover:underline font-semibold text-slate-800">
                    24/7 Hemodialysis Unit
                  </Link>,{' '}
                  <Link to="/demo-lab" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Pathology Laboratory
                  </Link>,{' '}
                  <Link to="/treatments/radiology" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Digital Radiology &amp; USG
                  </Link>,{' '}
                  <Link to="/gallery" className="hover:text-[#B90808] hover:underline text-slate-600">
                    Modular Operation Theatres
                  </Link>,{' '}
                  <span className="text-slate-600">24/7 Pharmacy</span>.
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/80 mt-6">
              <Link
                to="/emergency"
                className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
              >
                <span>24/7 Emergency Line</span>
                <ArrowRight className="w-3.5 h-3.5 text-rose-600" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
