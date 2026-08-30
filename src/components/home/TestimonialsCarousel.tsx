import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  HeartHandshake,
  ShieldCheck
} from 'lucide-react';
import { TESTIMONIALS } from '../../data/hospitalData';
import { SectionHeading } from '../common/SectionHeading';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Patient Voices & Healing Stories"
          title="Trusted by Over 1.5 Million Families"
          subtitle="Real stories of clinical recovery, life-saving interventions, and compassionate care from patients across Eastern India and neighboring regions."
        />

        <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-50 to-cyan-50/40 rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl relative">
          <Quote className="w-16 h-16 text-[#00A8B5]/20 absolute top-6 right-6" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Left: Patient Info & Photo */}
            <div className="text-center md:text-left space-y-3">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto md:mx-0 border-4 border-white shadow-lg">
                <img
                  src={current.image}
                  alt={current.patientName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="font-bold text-lg text-[#0F387A]">{current.patientName}</h4>
                <p className="text-xs text-slate-500">{current.city} • Age {current.age}</p>
              </div>

              <div className="inline-block bg-[#00A8B5]/15 text-[#008791] text-[11px] font-bold px-3 py-1 rounded-full">
                {current.treatment}
              </div>

              <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>

            {/* Right: Narrative & Doctor */}
            <div className="md:col-span-2 space-y-4">
              <p className="text-base sm:text-lg text-slate-800 font-medium italic leading-relaxed">
                "{current.quote}"
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {current.story}
              </p>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span>Treated under: <strong className="text-slate-800">{current.doctorName}</strong> ({current.department})</span>
                <span className="text-[#00A8B5] font-semibold">Verified Patient</span>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
            <div className="text-xs font-semibold text-slate-400">
              Story {currentIndex + 1} of {TESTIMONIALS.length}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="p-2 rounded-full bg-white hover:bg-[#0F387A] hover:text-white text-slate-700 shadow border border-slate-200 transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="p-2 rounded-full bg-white hover:bg-[#0F387A] hover:text-white text-slate-700 shadow border border-slate-200 transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};