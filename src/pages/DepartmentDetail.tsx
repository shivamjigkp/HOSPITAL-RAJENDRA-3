import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Bone, 
  Stethoscope, 
  Activity, 
  ShieldAlert, 
  Droplets, 
  Baby,
  CalendarCheck, 
  PhoneCall, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Cpu, 
  HelpCircle,
  ArrowLeft
} from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';

interface DepartmentDetailProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

const iconMap: Record<string, any> = {
  HeartPulse,
  Bone,
  Stethoscope,
  Activity,
  ShieldAlert,
  Droplets,
  Baby
};

export const DepartmentDetail: React.FC<DepartmentDetailProps> = ({ onOpenAppointment }) => {
  const { slug } = useParams<{ slug: string }>();
  const department = DEPARTMENTS.find(d => d.slug === slug || d.id === slug);

  if (!department) {
    return <Navigate to="/departments" replace />;
  }

  const Icon = iconMap[department.iconName] || Stethoscope;
  const deptDoctors = DOCTORS.filter(doc => doc.departmentId === department.id);

  return (
    <div className="py-10 bg-slate-50">
      {/* Breadcrumb & Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Link to="/departments" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A8B5] hover:underline mb-4">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Departments</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#09234D] text-white">
          <div className="absolute inset-0">
            <img
              src={department.image}
              alt={department.name}
              className="w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09234D] via-[#0F387A]/90 to-transparent" />
          </div>

          <div className="relative z-10 p-8 sm:p-14 max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#00A8B5] flex items-center justify-center text-white shadow-lg">
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/20">
                Center of Excellence
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              {department.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {department.shortDesc}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenAppointment(department.id)}
                className="px-6 py-3 rounded-xl bg-[#00A8B5] hover:bg-[#008791] text-white font-bold text-sm shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book OPD Consultation</span>
              </button>

              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-all flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>24x7 Emergency Line</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content & Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main 2 Cols */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-2xl font-bold text-[#0F387A]">Department Overview</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {department.description}
              </p>
              <div className="pt-2 text-xs font-semibold text-slate-500">
                Head of Department: <strong className="text-slate-800">{department.headOfDepartment}</strong>
              </div>
            </div>

            {/* Key Clinical Features */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-2xl font-bold text-[#0F387A]">Key Capabilities & Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {department.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Procedures Offered */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-2xl font-bold text-[#0F387A]">Procedures & Surgeries Offered</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                {department.procedures.map((proc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-cyan-50/50 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#00A8B5]" />
                    <span className="font-medium">{proc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology & Medical Equipment */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#00A8B5]" />
                <h2 className="text-2xl font-bold text-[#0F387A]">Advanced Technology & Equipment</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {department.technology.map((tech, i) => (
                  <span key={i} className="bg-blue-50 text-[#0F387A] text-xs font-semibold px-3 py-1.5 rounded-xl border border-blue-100">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Specialists */}
            {deptDoctors.length > 0 && (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
                <h2 className="text-2xl font-bold text-[#0F387A]">Department Consultants</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {deptDoctors.map(doc => (
                    <div key={doc.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex gap-4 items-center">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-[#0F387A]">{doc.name}</h4>
                        <p className="text-[11px] text-slate-500">{doc.qualifications}</p>
                        <button
                          onClick={() => onOpenAppointment(department.id, doc.id)}
                          className="text-xs font-bold text-[#00A8B5] hover:underline block pt-1 cursor-pointer"
                        >
                          Book Appointment &rarr;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {department.faqs.length > 0 && (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#00A8B5]" />
                  <h2 className="text-2xl font-bold text-[#0F387A]">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-3">
                  {department.faqs.map((faq, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900">{faq.question}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* OPD Timing Card */}
            <div className="p-6 rounded-3xl bg-white shadow-sm border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-[#0F387A]">
                <Clock className="w-5 h-5 text-[#00A8B5]" />
                <h3 className="font-bold text-base">OPD & Consultation Timings</h3>
              </div>
              <p className="text-xs text-slate-600 font-medium">{department.opdTimings}</p>
              <button
                onClick={() => onOpenAppointment(department.id)}
                className="w-full py-3 rounded-xl bg-[#0F387A] hover:bg-[#00A8B5] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Slot Now</span>
              </button>
            </div>

            {/* Emergency Hotline Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-600 to-red-700 text-white shadow-xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <PhoneCall className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-base">Emergency & Trauma Hotline</h3>
              <p className="text-xs text-white/80">Immediate clinical resuscitation and ambulance dispatch 24 hours a day.</p>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="block text-center py-2.5 rounded-xl bg-white text-rose-700 font-extrabold text-sm hover:bg-slate-100 transition-colors shadow"
              >
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>

            {/* Cashless TPA Notice */}
            <div className="p-6 rounded-3xl bg-white shadow-sm border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Cashless TPA Coverage</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                We accept all leading insurance companies and TPAs with on-desk immediate pre-authorization support.
              </p>
              <Link to="/payments" className="text-xs font-bold text-[#00A8B5] hover:underline block">
                View Empaneled TPAs &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};