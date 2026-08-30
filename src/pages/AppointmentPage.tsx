import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Stethoscope, 
  Clock, 
  AlertCircle,
  FileText,
  Trash2
} from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';

export const AppointmentPage: React.FC = () => {
  const [departmentId, setDepartmentId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10 AM - 1 PM)');
  const [medicalRemarks, setMedicalRemarks] = useState('');
  const [submittedToken, setSubmittedToken] = useState<string | null>(null);
  const [savedAppointments, setSavedAppointments] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('peerless_appointments') || '[]');
      setSavedAppointments(stored);
    } catch (e) {
      console.error(e);
    }
  }, [submittedToken]);

  const availableDoctors = departmentId 
    ? DOCTORS.filter(d => d.departmentId === departmentId)
    : DOCTORS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = 'PH-' + Math.floor(100000 + Math.random() * 900000);
    const appointmentData = {
      token,
      patientName,
      phone,
      email,
      departmentId,
      departmentName: DEPARTMENTS.find(d => d.id === departmentId)?.name || 'General OPD',
      doctorId,
      doctorName: DOCTORS.find(d => d.id === doctorId)?.name || 'Assigned Consultant',
      preferredDate,
      preferredSlot,
      medicalRemarks,
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('peerless_appointments') || '[]');
      existing.unshift(appointmentData);
      localStorage.setItem('peerless_appointments', JSON.stringify(existing));
    } catch (err) {
      console.error(err);
    }

    setSubmittedToken(token);
  };

  const clearHistory = () => {
    localStorage.removeItem('peerless_appointments');
    setSavedAppointments([]);
  };

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Outpatient Booking
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Schedule Doctor OPD Appointment
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Direct online booking for 35+ super-speciality departments. Instant booking token generated with SMS confirmation.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {submittedToken ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Appointment Successfully Booked!
            </h2>

            <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Thank you, <strong className="text-slate-900">{patientName}</strong>. Your consultation request has been logged in our hospital OPD registration system.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-md mx-auto text-left space-y-2 text-xs text-slate-700">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500 font-semibold">Appointment Reference Token:</span>
                <span className="font-extrabold text-[#0F387A] text-sm">{submittedToken}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Patient Name:</span>
                <span className="font-bold text-slate-900">{patientName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Contact Number:</span>
                <span className="font-bold text-slate-900">{phone}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Department:</span>
                <span className="font-bold text-slate-900">{DEPARTMENTS.find(d => d.id === departmentId)?.name || 'General OPD'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Doctor / Consultant:</span>
                <span className="font-bold text-slate-900">{DOCTORS.find(d => d.id === doctorId)?.name || 'Next Available Specialist'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Preferred Slot:</span>
                <span className="font-bold text-[#00A8B5]">{preferredDate} ({preferredSlot})</span>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => {
                  setSubmittedToken(null);
                  setPatientName('');
                  setPhone('');
                  setEmail('');
                  setPreferredDate('');
                  setMedicalRemarks('');
                }}
                className="px-6 py-3 rounded-xl bg-[#0F387A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#09234D] transition-colors"
              >
                Book Another Appointment
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0F387A]">Enter Patient & Consultation Details</h2>
              <p className="text-xs text-slate-500 mt-1">Fields marked with asterisk (*) are required for registration.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-sm">
              {/* Department & Doctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">1. Select Clinical Department *</label>
                  <select
                    value={departmentId}
                    onChange={(e) => {
                      setDepartmentId(e.target.value);
                      setDoctorId('');
                    }}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                  >
                    <option value="">-- Choose Department --</option>
                    {DEPARTMENTS.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">2. Select Specialist / Doctor</label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                  >
                    <option value="">-- Any Available Consultant --</option>
                    {availableDoctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name} - {doc.qualifications.split(',')[0]}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">3. Patient Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Ananya Sengupta"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      required
                      className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">4. Mobile Phone (for SMS Token) *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Email & Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">5. Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">6. Preferred Date of Consultation *</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                  />
                </div>
              </div>

              {/* Slot */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">7. Preferred Time Window</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Morning (10 AM - 1 PM)', 'Afternoon (2 PM - 5 PM)', 'Evening (5 PM - 8 PM)'].map(slot => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setPreferredSlot(slot)}
                      className={`px-4 py-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        preferredSlot === slot
                          ? 'border-[#0F387A] bg-[#0F387A] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">8. Health Concerns / Medical Symptoms (Optional)</label>
                <textarea
                  rows={3}
                  value={medicalRemarks}
                  onChange={(e) => setMedicalRemarks(e.target.value)}
                  placeholder="Describe any existing diagnoses, known allergies, or specific questions..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#0F387A] to-[#00A8B5] text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                Confirm Appointment Registration
              </button>
            </form>
          </div>
        )}

        {/* Saved Appointments Section */}
        {savedAppointments.length > 0 && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#00A8B5]" />
                <h3 className="text-lg font-bold text-[#0F387A]">Your Recent Bookings (This Browser)</h3>
              </div>
              <button
                onClick={clearHistory}
                className="text-xs text-rose-600 hover:underline flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            </div>

            <div className="space-y-3">
              {savedAppointments.map((app, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="font-extrabold text-[#0F387A]">{app.token}</div>
                    <div className="font-semibold text-slate-800">{app.patientName}</div>
                    <div className="text-slate-500">{app.departmentName} • {app.doctorName}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[#00A8B5]">{app.preferredDate}</div>
                    <div className="text-slate-400 text-[11px]">{app.preferredSlot}</div>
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