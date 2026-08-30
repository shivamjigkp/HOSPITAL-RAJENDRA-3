import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Stethoscope, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../../data/hospitalData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartmentId?: string;
  initialDoctorId?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialDepartmentId,
  initialDoctorId
}) => {
  const [departmentId, setDepartmentId] = useState(initialDepartmentId || '');
  const [doctorId, setDoctorId] = useState(initialDoctorId || '');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10 AM - 1 PM)');
  const [medicalRemarks, setMedicalRemarks] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bookingToken, setBookingToken] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialDepartmentId) setDepartmentId(initialDepartmentId);
    if (initialDoctorId) setDoctorId(initialDoctorId);
  }, [initialDepartmentId, initialDoctorId]);

  if (!isOpen) return null;

  const availableDoctors = departmentId 
    ? DOCTORS.filter(d => d.departmentId === departmentId)
    : DOCTORS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !preferredDate) {
      setErrorMsg('Please fill in Patient Name, Mobile Phone, and Preferred Date.');
      return;
    }

    const token = 'PH-' + Math.floor(100000 + Math.random() * 900000);
    const appointmentData = {
      token,
      patientName,
      phone,
      email,
      departmentId,
      departmentName: DEPARTMENTS.find(d => d.id === departmentId)?.name || 'General OPD',
      doctorId,
      doctorName: DOCTORS.find(d => d.id === doctorId)?.name || 'Next Available Specialist',
      preferredDate,
      preferredSlot,
      medicalRemarks,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('peerless_appointments') || '[]');
      existing.unshift(appointmentData);
      localStorage.setItem('peerless_appointments', JSON.stringify(existing));
    } catch (err) {
      console.error(err);
    }

    setBookingToken(token);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setPatientName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMedicalRemarks('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F387A] to-[#00A8B5] p-5 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Book OPD Appointment</h3>
            <p className="text-xs text-cyan-100">Peerless Hospital & B.K. Roy Research Centre, Kolkata</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">Appointment Request Received!</h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong className="text-slate-800">{patientName}</strong>. Your appointment request has been recorded. Our OPD desk will call you at <strong className="text-slate-800">{phone}</strong> within 2 hours to confirm your consultation slot.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-md mx-auto text-left space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Booking Reference:</span>
                  <span className="font-bold text-[#0F387A]">{bookingToken}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Department:</span>
                  <span className="font-semibold">{DEPARTMENTS.find(d => d.id === departmentId)?.name || 'General OPD'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Specialist:</span>
                  <span className="font-semibold">{DOCTORS.find(d => d.id === doctorId)?.name || 'Assigned Consultant'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Preferred Date:</span>
                  <span className="font-semibold">{preferredDate} ({preferredSlot})</span>
                </div>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#0F387A] hover:bg-[#09234D] text-white font-semibold rounded-lg text-sm transition-colors"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Department & Doctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select Department</label>
                  <select
                    value={departmentId}
                    onChange={(e) => {
                      setDepartmentId(e.target.value);
                      setDoctorId('');
                    }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                  >
                    <option value="">-- All Departments --</option>
                    {DEPARTMENTS.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select Doctor / Specialist</label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                  >
                    <option value="">-- Any Available Consultant --</option>
                    {availableDoctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name} ({doc.qualifications.split(',')[0]})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="e.g. Subir Ganguly"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      required
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Email & Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Date *</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="date"
                      value={preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      required
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Morning (10 AM - 1 PM)', 'Afternoon (2 PM - 5 PM)', 'Evening (5 PM - 8 PM)'].map(slot => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setPreferredSlot(slot)}
                      className={`px-3 py-2 text-xs rounded-lg border text-center transition-all ${
                        preferredSlot === slot 
                          ? 'border-[#0F387A] bg-[#0F387A] text-white font-semibold' 
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {slot.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Medical Symptoms Note */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Brief Symptoms / Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Describe your health issue or previous diagnosis..."
                  value={medicalRemarks}
                  onChange={(e) => setMedicalRemarks(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Instant SMS & Call Confirmation
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#0F387A] hover:bg-[#09234D] text-white rounded-lg text-xs font-bold shadow-md hover:shadow transition-all"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};