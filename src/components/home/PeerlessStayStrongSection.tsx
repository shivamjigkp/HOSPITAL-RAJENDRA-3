import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { SITE_CONFIG } from '../../data/demoHospitalData';

interface PeerlessStayStrongSectionProps {
  onOpenEnquiry: () => void;
  onOpenAppointment: () => void;
}

export const PeerlessStayStrongSection: React.FC<PeerlessStayStrongSectionProps> = ({
  onOpenEnquiry,
  onOpenAppointment
}) => {
  const steps = [
    {
      num: '1',
      title: 'Online Appointment',
      desc: 'Access healthcare easily with our online consultant booking.',
      image: '/gallery/operation-theatre.png',
      link: '/book-an-appointment'
    },
    {
      num: '2',
      title: 'Doctor OPD Consultation',
      desc: 'Consult in-person or online with senior super-specialists.',
      image: '/doctors/dr-abhishek-yadav.png',
      link: '/doctors'
    },
    {
      num: '3',
      title: 'Ayushman PM-JAY & Billing',
      desc: '100% Cashless surgical treatments under PM-JAY & TPAs.',
      image: '/gallery/ayushman-bharat.jpg',
      link: '/services'
    },
    {
      num: '4',
      title: 'Reports Download',
      desc: 'Get your digital pathology & radiology reports in one click.',
      image: '/gallery/hospital-facility-1.jpg',
      link: '/my-reports'
    }
  ];

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left 8 Cols: Simple Process */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            <PeerlessSectionTitle
              subtitle="Simple Process"
              title="Helping You Stay Strong"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-2">
              {steps.map((step) => (
                <Link
                  key={step.num}
                  to={step.link}
                  className="group flex flex-col items-center text-center space-y-3 p-3 rounded-2xl hover:bg-slate-50 transition-all"
                >
                  {/* Thumbnail with Number badge */}
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-sm bg-slate-900 border border-slate-200">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-[#0F387A] text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                      {step.num}
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-[#0F387A] group-hover:text-[#B90808] transition-colors line-clamp-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right 4 Cols: Helpdesk Container (Peerless Yellow #FFF6E0 box) */}
          <div className="lg:col-span-4">
            <div className="h-full bg-[#FFF6E0] rounded-3xl p-6 sm:p-8 border border-[#F0E0B0] shadow-sm flex flex-col justify-between space-y-6">
              
              <div className="space-y-3">
                <p className="font-bold text-xs uppercase tracking-wider text-[#B90808] inline-flex items-center gap-1.5">
                  <span>Patient Helpdesk</span>
                  <svg width="43" height="8" viewBox="0 0 43 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M35 4C35 6.20914 36.7909 8 39 8C41.2091 8 43 6.20914 43 4C43 1.79086 41.2091 0 39 0C36.7909 0 35 1.79086 35 4ZM0 4.75H39V3.25H0V4.75Z"
                      fill="#B90808"
                    />
                  </svg>
                </p>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F387A] tracking-tight">
                  24/7 Care Coordinator
                </h3>

                <p className="text-xs text-slate-700 leading-relaxed">
                  Our patient helpdesk ensures seamless healthcare with dedicated support in OPD booking, Ayushman Bharat PM-JAY cashless claims, and emergency care.
                </p>
              </div>

              {/* Contacts */}
              <div className="space-y-2 text-xs font-semibold text-slate-800 pt-2 border-t border-[#E8D4A0]">
                <div className="flex items-center gap-2">
                  <span className="text-[#B90808] font-bold">Call :</span>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="hover:underline text-[#0F387A] font-bold">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#B90808] font-bold">Email :</span>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline text-[#0F387A]">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onOpenEnquiry}
                className="w-full py-3.5 bg-[#0F387A] hover:bg-[#00274D] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all transform hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
