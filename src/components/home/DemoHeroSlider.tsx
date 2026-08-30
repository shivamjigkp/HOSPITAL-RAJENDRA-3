import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CalendarCheck, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/demoHospitalData';

interface DemoHeroSliderProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const DemoHeroSlider: React.FC<DemoHeroSliderProps> = ({ onOpenAppointment }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-slate-950 aspect-[16/9] sm:aspect-[21/9] max-h-[600px] select-none">
      
      {/* Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Background Image with Dark Vignette */}
          <img
            src={slide.bgImage}
            alt={slide.heading}
            className="w-full h-full object-cover object-center transform scale-102 transition-transform duration-7000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F387A]/90 via-[#0F387A]/60 to-black/30" />

          {/* Peerless Overlay Content Card */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl bg-white/10 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-white/20 shadow-2xl text-white space-y-4 animate-in fade-in slide-in-from-left-6 duration-700">
                
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#B90808] text-white text-xs font-bold uppercase tracking-wider shadow">
                  <span>{slide.badge}</span>
                </div>

                {/* Subtitle & Title */}
                <div className="space-y-1">
                  <h5 className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                    {slide.highlightPill}
                  </h5>
                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white drop-shadow">
                    {slide.heading}
                  </h1>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-base text-slate-100 leading-relaxed drop-shadow line-clamp-3">
                  {slide.subheading}
                </p>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onOpenAppointment()}
                    className="px-6 py-3 bg-[#B90808] hover:bg-[#9B0707] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>{slide.primaryCta || 'Book Appointment'}</span>
                  </button>

                  <Link
                    to={slide.secondaryLink || '/services'}
                    className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-bold text-xs uppercase tracking-wider rounded-xl backdrop-blur-sm transition-all flex items-center gap-2"
                  >
                    <span>{slide.secondaryCta || 'Know More'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            </div>
          </div>

        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#0F387A] text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-lg hover:scale-110"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#0F387A] text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-lg hover:scale-110"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? 'w-8 h-2.5 bg-[#B90808]'
                : 'w-2.5 h-2.5 bg-white/60 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
};
