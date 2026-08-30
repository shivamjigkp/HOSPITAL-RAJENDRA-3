import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Stethoscope, 
  MapPin, 
  Clock, 
  Award, 
  GraduationCap, 
  CheckCircle2, 
  CalendarCheck, 
  Phone, 
  Star, 
  ArrowLeft, 
  Share2, 
  Languages, 
  ShieldCheck,
  Building,
  Heart,
  Video
} from 'lucide-react';
import { DOCTORS, HOSPITALS, SPECIALITIES, SITE_CONFIG } from '../data/demoHospitalData';

interface DoctorDetailPageProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const DoctorDetailPage: React.FC<DoctorDetailPageProps> = ({ onOpenAppointment }) => {
  const { slug } = useParams<{ slug: string }>();
  const doctor = DOCTORS.find(d => d.slug === slug || d.id === slug);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('Morning (10:00 AM - 01:00 PM)');
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'procedures' | 'qualifications' | 'schedule'>('overview');

  if (!doctor) {
    return <Navigate to="/doctors" replace />;
  }

  const relatedDoctors = DOCTORS.filter(
    d => d.specialityId === doctor.specialityId && d.id !== doctor.id
  ).slice(0, 3);

  const handleInlineBook = (e: React.FormEvent) => {
    e.preventDefault();
    const token = 'RH-DOC-' + Math.floor(100000 + Math.random() * 900000);
    const appointmentData = {
      token,
      patientName,
      mobileNumber,
      hospitalLocation: doctor.hospitalName,
      specialty: doctor.speciality,
      doctor: doctor.name,
      appointmentDate: selectedDate || new Date().toISOString().split('T')[0],
      preferredTime: selectedTime,
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('rajendra_hospital_appointments') || '[]');
      existing.unshift(appointmentData);
      localStorage.setItem('rajendra_hospital_appointments', JSON.stringify(existing));
    } catch (err) {
      console.error(err);
    }

    setBookingSuccess(token);
  };

  return (
    <div className="py-10 bg-slate-50">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-[#003B70]">Home</Link>
          <span>/</span>
          <Link to="/doctors" className="hover:text-[#003B70]">Doctors</Link>
          <span>/</span>
          <span className="text-[#003B70] font-bold">{doctor.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Doctor Hero Profile Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Doctor Photo & Quick Stats */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left space-y-4">
              <div className="relative w-64 h-72 sm:w-72 sm:h-80 rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-slate-100 mx-auto sm:mx-0">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 bg-[#003B70]/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-xl shadow flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#28B8B2]" />
                  <span>Verified Medical Faculty</span>
                </div>
              </div>

              <div className="w-full grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                  <div className="text-xl font-extrabold text-[#003B70]">{doctor.experienceYears}+</div>
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="p-3 bg-teal-50/60 rounded-2xl border border-teal-100 text-center">
                  <div className="text-xl font-extrabold text-[#28B8B2] flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                  </div>
                  <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">Patient Rating</div>
                </div>
              </div>
            </div>

            {/* Right: Detailed Bio, Titles & Badges */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="bg-[#28B8B2]/15 text-[#1E9E98] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/30">
                  {doctor.speciality}
                </span>
                <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full">
                  {doctor.state}
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight leading-tight">
                  {doctor.name}
                </h1>
                <p className="text-xs sm:text-sm font-bold text-[#28B8B2] mt-1">
                  {doctor.designation}
                </p>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  {doctor.qualifications}
                </p>
              </div>

              {/* Hospital Affiliation & Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-y border-slate-100 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Primary OPD Campus:</strong>
                    <span className="text-slate-600">{doctor.hospitalName}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#28B8B2] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Consultation Hours:</strong>
                    <span className="text-slate-600">{doctor.opdSchedule}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Languages className="w-4 h-4 text-[#003B70] shrink-0" />
                  <span>Languages Spoken: <strong className="text-slate-900 font-bold">{doctor.languages.join(', ')}</strong></span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#28B8B2] shrink-0" />
                  <span>Direct Helpdesk: <strong className="text-slate-900 font-bold">{SITE_CONFIG.phone}</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenAppointment(doctor.specialityId, doctor.id)}
                  className="px-6 py-3.5 rounded-xl bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book In-Clinic Appointment</span>
                </button>

                <button
                  onClick={() => onOpenAppointment(doctor.specialityId, doctor.id)}
                  className="px-6 py-3.5 rounded-xl bg-[#003B70] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider shadow transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-[#28B8B2]" />
                  <span>Request Video Consult</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Content Layout: Left Tabs + Right Booking Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Tabbed Doctor Details */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tabs Header */}
            <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              {[
                { id: 'overview', label: 'About Doctor' },
                { id: 'procedures', label: 'Procedures & Expertise' },
                { id: 'qualifications', label: 'Education & Honors' },
                { id: 'schedule', label: 'OPD Schedule' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#003B70] text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content 1: Overview */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#003B70] mb-3">Clinical Profile & Philosophy</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {doctor.about}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-[#003B70] uppercase tracking-wider mb-3">
                    Areas of Clinical Focus
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {doctor.procedures.map((proc, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-[#28B8B2] shrink-0" />
                        <span>{proc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab Content 2: Procedures */}
            {activeTab === 'procedures' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-[#003B70]">Specialized Treatments & Surgical Protocols</h3>
                <p className="text-xs text-slate-600">
                  {doctor.name} provides advanced, minimally invasive treatment protocols matching global clinical benchmarks.
                </p>

                <div className="space-y-3">
                  {doctor.procedures.map((proc, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#28B8B2] shrink-0" />
                        <h4 className="font-bold text-sm text-[#003B70]">{proc}</h4>
                      </div>
                      <p className="text-xs text-slate-500 pl-6">
                        Performed utilizing advanced laparoscopic towers, laser energy sources, or robotic surgical arms with minimal patient downtime.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Content 3: Qualifications & Honors */}
            {activeTab === 'qualifications' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-8">
                {/* Education */}
                {doctor.education && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-[#28B8B2]" />
                      <h3 className="text-lg font-bold text-[#003B70]">Educational Background</h3>
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-700 pl-7 list-disc">
                      {doctor.education.map((edu, idx) => (
                        <li key={idx} className="font-medium">{edu}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Awards */}
                {doctor.awards && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-500" />
                      <h3 className="text-lg font-bold text-[#003B70]">Awards & Clinical Honors</h3>
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-700 pl-7 list-disc">
                      {doctor.awards.map((aw, idx) => (
                        <li key={idx} className="font-medium text-slate-800">{aw}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Memberships */}
                {doctor.memberships && (
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      <h3 className="text-lg font-bold text-[#003B70]">Professional Memberships</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {doctor.memberships.map((mem, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-800 text-xs px-3 py-1 rounded-full font-medium border border-slate-200">
                          {mem}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab Content 4: OPD Schedule */}
            {activeTab === 'schedule' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-[#003B70]">Weekly Outpatient Department (OPD) Timings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-[#003B70] border-b border-slate-200">
                        <th className="p-3 font-bold">Hospital Campus</th>
                        <th className="p-3 font-bold">Days</th>
                        <th className="p-3 font-bold">OPD Timing</th>
                        <th className="p-3 font-bold">Booking Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-3 font-semibold text-slate-900">{doctor.hospitalName}</td>
                        <td className="p-3 text-slate-600">{doctor.opdSchedule.split('(')[0] || 'Mon to Sat'}</td>
                        <td className="p-3 text-[#28B8B2] font-bold">{doctor.opdSchedule.split('(')[1]?.replace(')', '') || doctor.opdSchedule}</td>
                        <td className="p-3">
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            Available
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Instant Booking Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 sticky top-24">
            <div>
              <span className="text-[10px] font-bold text-[#28B8B2] uppercase tracking-wider">Fast-Track Confirmation</span>
              <h3 className="text-lg font-bold text-[#003B70]">Book OPD Consultation</h3>
              <p className="text-xs text-slate-500 mt-0.5">Consult with {doctor.name}</p>
            </div>

            {bookingSuccess ? (
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm text-emerald-900">Appointment Requested!</h4>
                <div className="text-xs text-emerald-800">Token: <strong>{bookingSuccess}</strong></div>
                <p className="text-[11px] text-slate-600">Our medical coordinator will contact you via WhatsApp/SMS to confirm your slot.</p>
                <button
                  onClick={() => setBookingSuccess(null)}
                  className="px-4 py-2 bg-[#003B70] text-white text-xs font-bold rounded-xl uppercase tracking-wider"
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineBook} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajat Verma"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                  >
                    <option>Morning (10:00 AM - 01:00 PM)</option>
                    <option>Afternoon (02:00 PM - 05:00 PM)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Related Doctors */}
        {relatedDoctors.length > 0 && (
          <div className="space-y-6 pt-6">
            <h3 className="text-2xl font-bold text-[#003B70]">Other Specialists in {doctor.speciality}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDoctors.map(doc => (
                <div key={doc.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-4">
                    <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover object-top" />
                    <div>
                      <h4 className="font-bold text-sm text-[#003B70]">{doc.name}</h4>
                      <div className="text-[11px] font-semibold text-[#28B8B2]">{doc.designation}</div>
                      <div className="text-[10px] text-slate-400">{doc.experienceYears}+ Years Exp</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/doctors/${doc.slug}`}
                      className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl text-center"
                    >
                      View Profile
                    </Link>
                    <button
                      onClick={() => onOpenAppointment(doc.specialityId, doc.id)}
                      className="flex-1 py-2 bg-[#003B70] hover:bg-[#00274D] text-white text-xs font-bold rounded-xl"
                    >
                      Book OPD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
