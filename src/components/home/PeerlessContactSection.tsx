import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2 
} from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { SITE_CONFIG } from '../../data/demoHospitalData';
import { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../common/SocialIcons';

export const PeerlessContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <PeerlessSectionTitle
          subtitle="Contact Us"
          title="Reach Out to Us"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left 6 Cols: Navy Contact Form (Peerless Style) */}
          <div className="lg:col-span-6 bg-[#0F387A] text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#0D2E63]">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
              Get In Touch With Us
            </h3>
            <p className="text-xs text-slate-300 mb-6">
              Please fill out the form below for any clinical queries or appointments. Our patient coordinator will contact you within 24 hours.
            </p>

            {submitted ? (
              <div className="p-6 bg-white/10 rounded-2xl border border-white/20 text-center space-y-2 animate-in zoom-in-95 duration-200">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-base text-white">Form Submitted Successfully!</h4>
                <p className="text-xs text-slate-200">Thank you, {fullName}. Our care team will call you shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-1.5 bg-white text-[#0F387A] font-bold text-xs rounded-xl cursor-pointer"
                >
                  Send Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs text-slate-900">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email Id *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 font-medium"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone No *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Enter Your Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 font-medium"
                  />
                </div>

                <div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Your Message *"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-300 font-medium"
                  />
                </div>

                <div className="text-center pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-white hover:bg-slate-100 text-[#0F387A] font-extrabold text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer transition-all transform hover:scale-102"
                  >
                    Submit Query
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 6 Cols: Connect & Social & Location */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h4 className="text-lg font-extrabold text-[#0F387A] mb-4">
                Connect With Rajendra Hospital
              </h4>

              <ul className="space-y-4 text-xs font-semibold text-slate-700">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0F387A] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-[#B90808] hover:underline text-sm font-bold">
                    {SITE_CONFIG.phone}
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0F387A] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#B90808] hover:underline">
                    {SITE_CONFIG.email}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0F387A] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="leading-relaxed">
                    {SITE_CONFIG.address}
                  </span>
                </li>
              </ul>
            </div>

            {/* Follow Us Social Icons (Peerless circular style) */}
            <div className="pt-2">
              <h4 className="text-xs font-extrabold text-[#0F387A] uppercase tracking-wider mb-3">
                Follow Us
              </h4>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: <FacebookIcon className="w-4 h-4" />, href: 'https://facebook.com', bg: 'bg-[#3b5998]' },
                  { icon: <YoutubeIcon className="w-4 h-4" />, href: 'https://youtube.com', bg: 'bg-[#c4302b]' },
                  { icon: <InstagramIcon className="w-4 h-4" />, href: 'https://instagram.com', bg: 'bg-[#e4405f]' },
                  { icon: <TwitterIcon className="w-4 h-4" />, href: 'https://twitter.com', bg: 'bg-[#1da1f2]' },
                  { icon: <LinkedinIcon className="w-4 h-4" />, href: 'https://linkedin.com', bg: 'bg-[#0077b5]' }
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-9 h-9 rounded-full ${s.bg} text-white flex items-center justify-center shadow hover:opacity-90 transition-opacity`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Map Preview Box */}
            <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="font-bold text-xs text-[#0F387A] block">Campus Location</span>
                <p className="text-[11px] text-slate-500">Deoria Road, Near MMMUT Engineering College, Gorakhpur</p>
              </div>
              <a
                href="https://maps.google.com/?q=Rajendra+Hospital+Gorakhpur"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#0F387A] text-white text-xs font-bold rounded-xl shadow shrink-0"
              >
                Open Maps
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
