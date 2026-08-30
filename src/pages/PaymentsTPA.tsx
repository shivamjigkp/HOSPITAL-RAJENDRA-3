import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  CreditCard, 
  CheckCircle2, 
  HelpCircle, 
  PhoneCall, 
  FileText,
  Clock
} from 'lucide-react';
import { TPA_PARTNERS, HOSPITAL_INFO } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

export const PaymentsTPA: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Insurance & Cashless Facility
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            100% Cashless Mediclaim & TPA Desk
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Hassle-free, rapid cashless hospitalization with round-the-clock on-desk insurance coordinators.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Step-by-Step Guide */}
        <div>
          <SectionHeading
            badge="Process Workflow"
            title="How Cashless Hospitalization Works"
            subtitle="Follow these simple steps for seamless cashless admission approval."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Report to TPA Desk",
                desc: "Present your Health Insurance Card / Policy copy, photo ID, and doctor's admission advice at the TPA Desk (Ground Floor)."
              },
              {
                step: "02",
                title: "Pre-Auth Submission",
                desc: "Our insurance desk fills out the cashless pre-authorization form and submits it electronically to your TPA/Insurer."
              },
              {
                step: "03",
                title: "Initial Approval",
                desc: "Your TPA reviews the medical request and issues an Initial Approval Letter granting cashless hospital stay."
              },
              {
                step: "04",
                title: "Final Settlement",
                desc: "At the time of discharge, final bills are submitted directly to the insurer. You only pay non-medical deductions if any."
              }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 relative overflow-hidden">
                <div className="text-3xl font-extrabold text-[#00A8B5]/30">{item.step}</div>
                <h3 className="text-lg font-bold text-[#0F387A]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Empaneled TPAs Grid */}
        <div>
          <SectionHeading
            badge="Empaneled Network"
            title="Our Insurance & TPA Partners"
            subtitle="Peerless Hospital is empaneled with all major private and public health insurers across India."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {TPA_PARTNERS.map((tpa) => (
              <div
                key={tpa.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3.5"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#0F387A] font-extrabold flex items-center justify-center text-sm shrink-0 border border-slate-200">
                  {tpa.logoPlaceholder}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{tpa.name}</h4>
                  <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Cashless Empaneled</span>
                  </div>
                  <div className="text-[10px] text-slate-400">Toll-free: {tpa.tollFree}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact TPA Desk */}
        <div className="p-8 rounded-3xl bg-cyan-50 border border-cyan-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#0F387A]">Have Questions About Your Health Insurance Policy?</h3>
            <p className="text-xs sm:text-sm text-slate-600">Our dedicated Corporate & TPA Helpdesk is available 24x7 to verify your policy eligibility.</p>
          </div>
          <a
            href={`tel:${HOSPITAL_INFO.phone}`}
            className="px-6 py-3 rounded-xl bg-[#0F387A] hover:bg-[#09234D] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors shrink-0"
          >
            Call TPA Helpdesk (Ext 1202)
          </a>
        </div>
      </div>
    </div>
  );
};