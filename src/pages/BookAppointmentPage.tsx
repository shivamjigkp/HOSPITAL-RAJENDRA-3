import React, { useState } from 'react';
import { 
  CalendarCheck, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { HOSPITALS, SPECIALITIES, DOCTORS, SITE_CONFIG } from '../data/demoHospitalData';

export const BookAppointmentPage: React.FC = () => {
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('rajendra-gorakhpur');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (10:00 AM - 01:00 PM)');
  const [medicalConcern, setMedicalConcern] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [submittedToken, setSubmittedToken] = useState<string | null>(null);
  const [savedAppointments, setSavedAppointments] = useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('rajendra_hospital_appointments') || '[]');
    } catch {
      return [];
    }
  });

  const availableDoctors = selectedSpecialty
    ? DOCTORS.filter(d => d.specialityId === selectedSpecialty)
    : DOCTORS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = 'RH-APT-' + Math.floor(100000 + Math.random() * 900000);
    const appointmentData = {
      token,
      patientName,
      mobileNumber,
      emailAddress,
      hospitalLocation: HOSPITALS.find(h => h.id === selectedLocation)?.name || 'Rajendra Hospital, Gorakhpur',
      specialty: SPECIALITIES.find(s => s.id === selectedSpecialty)?.title || 'General Consultation',
      doctor: DOCTORS.find(d => d.id === selectedDoctor)?.name || 'Next Available Consultant',
      appointmentDate,
      preferredTime,
      medicalConcern,
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('rajendra_hospital_appointments') || '[]');
      existing.unshift(appointmentData);
      localStorage.setItem('rajendra_hospital_appointments', JSON.stringify(existing));
      setSavedAppointments(existing);
    } catch (err) {
      console.error(err);
    }

    setSubmittedToken(token);
  };

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Outpatient Booking
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Schedule Doctor OPD Appointment
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Direct online booking across 16+ hospital locations and 40+ medical specialities.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {submittedToken ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#003B70]">
              Appointment Request Submitted!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Your appointment request has been submitted successfully. Our care team will contact you shortly.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-md mx-auto text-left space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500 font-semibold">Reference Token:</span>
                <span className="font-extrabold text-[#003B70] text-sm">{submittedToken}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-900">{patientName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Scheduled Date:</span>
                <span className="font-bold text-[#28B8B2]">{appointmentDate} ({preferredTime})</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSubmittedToken(null);
                setPatientName('');
                setMobileNumber('');
              }}
              className="px-6 py-3 rounded-xl bg-[#003B70] text-white font-bold text-xs uppercase tracking-wider"
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-6">
            <h2 className="text-2xl font-bold text-[#003B70]">Enter Patient & Consultation Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Name *</label>
                  <input type="text" required placeholder="e.g. Ramesh Chandra" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <input type="tel" required placeholder="+91 98765 43210" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Location *</label>
                  <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]">
                    {HOSPITALS.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Specialty *</label>
                  <select value={selectedSpecialty} onChange={(e) => setSelectedSpecialty(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]">
                    <option value="">-- Choose Specialty --</option>
                    {SPECIALITIES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Doctor</label>
                  <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]">
                    <option value="">-- Any Available Consultant --</option>
                    {availableDoctors.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Appointment Date *</label>
                  <input type="date" required min={new Date().toISOString().split('T')[0]} value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Preferred Time *</label>
                <select value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2]">
                  <option>Morning (10:00 AM - 01:00 PM)</option>
                  <option>Afternoon (02:00 PM - 05:00 PM)</option>
                  <option>Evening (05:00 PM - 08:00 PM)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input type="checkbox" id="termsCheck" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="rounded text-[#28B8B2]" />
                <label htmlFor="termsCheck" className="text-[11px] text-slate-600">I agree to be contacted by Rajendra Hospital for appointment confirmation.</label>
              </div>

              <button type="submit" className="w-full py-4 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg cursor-pointer transition-colors">
                Book an Appointment
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};