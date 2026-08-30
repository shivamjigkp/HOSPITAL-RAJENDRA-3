import React, { useState, useEffect } from 'react';
import { 
  X, 
  CalendarCheck, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Stethoscope, 
  Clock, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { HOSPITALS, SPECIALITIES, DOCTORS, SITE_CONFIG } from '../../data/demoHospitalData';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpecialityId?: string;
  initialDoctorId?: string;
}

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({
  isOpen,
  onClose,
  initialSpecialityId,
  initialDoctorId
}) => {
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('rajendra-gorakhpur');
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialityId || '');
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctorId || '');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (10:00 AM - 01:00 PM)');
  const [medicalConcern, setMedicalConcern] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [submittedToken, setSubmittedToken] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialSpecialityId) setSelectedSpecialty(initialSpecialityId);
    if (initialDoctorId) setSelectedDoctor(initialDoctorId);
  }, [initialSpecialityId, initialDoctorId]);

  if (!isOpen) return null;

  const availableDoctors = selectedSpecialty
    ? DOCTORS.filter(d => d.specialityId === selectedSpecialty)
    : DOCTORS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!patientName.trim() || !mobileNumber.trim() || !appointmentDate || !agreeTerms) {
      setErrorMessage('Please fill in all mandatory fields and agree to the communication terms.');
      return;
    }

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
      localStorage.setItem('demo_hospital_appointments', JSON.stringify(existing));
    } catch (err) {
      console.error(err);
    }

    setSubmittedToken(token);
  };

  const handleReset = () => {
    setSubmittedToken(null);
    setPatientName('');
    setMobileNumber('');
    setEmailAddress('');
    setAppointmentDate('');
    setMedicalConcern('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedToken ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#003B70]">
              Appointment Request Submitted!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              Your appointment request has been submitted successfully. Our care team will contact you shortly.
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-left max-w-md mx-auto space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Booking Reference Token:</span>
                <span className="font-extrabold text-[#003B70]">{submittedToken}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-900">{patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Contact:</span>
                <span className="font-bold text-slate-900">{mobileNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Scheduled Date:</span>
                <span className="font-bold text-[#28B8B2]">{appointmentDate} ({preferredTime})</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 bg-[#003B70] hover:bg-[#00274D] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow cursor-pointer"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#28B8B2] bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                Direct OPD Booking
              </span>
              <h3 className="text-2xl font-extrabold text-[#003B70] mt-2">
                Schedule Your Appointment Online
              </h3>
              <p className="text-xs text-slate-500">
                Choose your preferred doctor, hospital location, and consultation slot.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Row 1: Patient Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya Sengupta"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Hospital Location *</label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium text-slate-800"
                  >
                    {HOSPITALS.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3: Specialty & Doctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Specialty *</label>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => {
                      setSelectedSpecialty(e.target.value);
                      setSelectedDoctor('');
                    }}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium text-slate-800"
                  >
                    <option value="">-- Choose Specialty --</option>
                    {SPECIALITIES.map(s => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Doctor</label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium text-slate-800"
                  >
                    <option value="">-- Any Available Specialist --</option>
                    {availableDoctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name} ({doc.speciality})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Date & Preferred Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Appointment Date *</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Preferred Time *</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium"
                  >
                    <option>Morning (10:00 AM - 01:00 PM)</option>
                    <option>Afternoon (02:00 PM - 05:00 PM)</option>
                    <option>Evening (05:00 PM - 08:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Message / Medical Concern */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Message / Medical Concern (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Describe your current symptoms or diagnosis..."
                  value={medicalConcern}
                  onChange={(e) => setMedicalConcern(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#28B8B2] focus:outline-none"
                />
              </div>

              {/* Consent Checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded text-[#28B8B2] focus:ring-[#28B8B2]"
                />
                <label htmlFor="agreeTerms" className="text-[11px] text-slate-600 cursor-pointer">
                  I agree to be contacted by Demo Hospital via SMS, WhatsApp, and Phone for clinical coordination.
                </label>
              </div>

              {/* Orange Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg transition-colors cursor-pointer"
              >
                Book an Appointment
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};