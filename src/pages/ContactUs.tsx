import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Ambulance, 
  Send, 
  CheckCircle2,
  Building,
  Navigation
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { SectionHeading } from '../components/common/SectionHeading';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    department: 'General Inquiry',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-12 bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F387A] to-[#09234D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#00A8B5]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#00A8B5]/40">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact & Emergency Directory
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            24x7 Ambulance dispatch, OPD booking desk, TPA inquiries, and hospital directions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-600 to-red-700 text-white shadow-lg space-y-2">
            <Ambulance className="w-8 h-8 text-amber-300" />
            <div className="text-xs font-bold uppercase tracking-wider text-rose-200">24x7 Ambulance</div>
            <div className="text-xl font-bold">{HOSPITAL_INFO.emergencyPhone}</div>
            <p className="text-[11px] text-white/80">Immediate cardiac resuscitation & trauma dispatch.</p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <Phone className="w-8 h-8 text-[#0F387A]" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Board Lines / OPD</div>
            <div className="text-lg font-bold text-slate-900">{HOSPITAL_INFO.phone}</div>
            <p className="text-[11px] text-slate-500">General OPD appointment desk & inquiries.</p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <Mail className="w-8 h-8 text-[#00A8B5]" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Desk</div>
            <div className="text-sm font-bold text-slate-900 truncate">{HOSPITAL_INFO.email}</div>
            <p className="text-[11px] text-slate-500">Corporate, TPA & feedback communications.</p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <Clock className="w-8 h-8 text-emerald-600" />
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Visiting Hours</div>
            <div className="text-xs font-bold text-slate-900">11:30 AM - 12:30 PM & 5 - 6 PM</div>
            <p className="text-[11px] text-slate-500">Patient safety and infection control hours.</p>
          </div>
        </div>

        {/* Inquiry Form & Map Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[#0F387A]">Send Us a Message</h3>
              <p className="text-xs text-slate-500 mt-1">Fill in the details below and our hospital relations team will revert within 24 hours.</p>
            </div>

            {sent ? (
              <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-emerald-900">Message Delivered Successfully!</h4>
                <p className="text-xs text-emerald-700">Thank you, {formData.name}. Our patient desk will get back to you shortly.</p>
                <button
                  onClick={() => setSent(false)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                    placeholder="e.g. Ramesh Chandra Roy"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                  >
                    <option>General Inquiry</option>
                    <option>Doctor Consultation / OPD</option>
                    <option>Health Check-Up Packages</option>
                    <option>TPA & Mediclaim Desk</option>
                    <option>Academic / DNB Program</option>
                    <option>Patient Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message / Query *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#00A8B5] focus:outline-none text-xs"
                    placeholder="Write your inquiry or question in detail..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0F387A] hover:bg-[#09234D] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Location & Map Embed */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-rose-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-base text-[#0F387A]">Hospital Address & Directions</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{HOSPITAL_INFO.fullAddress}</p>
                  <div className="text-xs text-slate-500 mt-2">
                    Nearest Metro Station: <strong>Kavi Subhash (New Garia) Metro / Shahid Khudiram Metro</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map Embed */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200 h-96 bg-slate-200">
              <iframe
                title="Peerless Hospital Kolkata Location Map"
                src="https://maps.google.com/maps?q=Peerless+Hospital+Panchasayar+Kolkata&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};