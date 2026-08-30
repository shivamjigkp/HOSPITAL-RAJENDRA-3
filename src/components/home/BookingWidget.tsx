import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  CalendarCheck,
  Stethoscope,
  Sparkles
} from 'lucide-react';
import { HOSPITALS, SPECIALITIES, DOCTORS } from '../../data/demoHospitalData';

interface BookingWidgetProps {
  onOpenAppointmentWithDetails: (deptId?: string, doctorId?: string) => void;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ onOpenAppointmentWithDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('demo-delhi');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('Morning (10:00 AM - 01:00 PM)');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();

  // Search filter across doctors & specialities
  const filteredSuggestions = searchTerm.trim() === '' ? [] : [
    ...SPECIALITIES.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).map(s => ({
      type: 'Specialty',
      id: s.id,
      title: s.title
    })),
    ...DOCTORS.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.speciality.toLowerCase().includes(searchTerm.toLowerCase())).map(d => ({
      type: 'Doctor',
      id: d.id,
      title: `${d.name} (${d.speciality})`,
      deptId: d.specialityId
    }))
  ];

  const handleSelectSuggestion = (item: any) => {
    setSearchTerm(item.title);
    setShowSuggestions(false);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenAppointmentWithDetails();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 relative z-30">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80">
        
        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold text-[#10B981] uppercase tracking-wider">
              Instant OPD &amp; Online Consultation
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#003B70]">
              Schedule Your Appointment Online
            </h2>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            Senior Medical Specialists Available at Rajendra Hospital
          </div>
        </div>

        {/* 4-Field Form */}
        <form onSubmit={handleBookSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Field 1: Search Doctor or Specialty (with Autocomplete) */}
          <div className="lg:col-span-2 relative">
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
              <Stethoscope className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Search Doctor or Specialty</span>
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="e.g. Urology, Dr. Abhishek Yadav, Gynaecology..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#10B981] focus:outline-none font-medium"
              />
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 max-h-56 overflow-y-auto">
                {filteredSuggestions.map((item, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => handleSelectSuggestion(item)}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-xs flex items-center justify-between group cursor-pointer"
                  >
                    <span className="font-semibold text-slate-800 group-hover:text-[#003B70]">{item.title}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-medium">{item.type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Field 2: Select Location */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#28B8B2]" />
              <span>Select Location</span>
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium"
            >
              {HOSPITALS.map(h => (
                <option key={h.id} value={h.id}>{h.name}</option>
              ))}
            </select>
          </div>

          {/* Field 3: Select Date */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#28B8B2]" />
              <span>Select Date</span>
            </label>
            <input
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-[#28B8B2] focus:outline-none font-medium"
            />
          </div>

          {/* Field 4: CTA Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 bg-[#F36B21] hover:bg-[#D95510] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer h-[42px]"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};