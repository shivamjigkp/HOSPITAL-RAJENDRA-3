import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  CalendarCheck, 
  PhoneCall, 
  Sparkles,
  Activity
} from 'lucide-react';
import { HERO_SLIDES, HOSPITAL_INFO } from '../../data/hospitalData';

interface HeroSliderProps {
  onOpenAppointment: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenAppointment }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<any>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isPaused) {
      timeoutRef.current = setTimeout(nextSlide, 6000);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentSlide, isPaused]);

  return (
    <div 
      className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[660px] sm:min-h-[720px] lg:min-h-[780px] flex items-start"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with Medical Navy / Cyan Gradient Overlay */}
            <img
              src={slide.bgImage}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09234D]/95 via-[#0F387A]/85 to-slate-950/40 z-10" />
            <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/80 z-10" />

            {/* Slide Content */}
            <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-start pt-24 sm:pt-28 pb-40">
              <div className="max-w-2xl lg:max-w-3xl space-y-4">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8B5]/25 border border-[#00A8B5]/50 text-cyan-200 text-xs sm:text-sm font-semibold backdrop-blur-md">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>{slide.badge}</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-md">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl">
                  {slide.subtitle}
                </p>

                {/* Highlights pill */}
                <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 px-4 py-2 rounded-xl backdrop-blur-sm w-fit">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{slide.highlight}</span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      if (slide.primaryLink.startsWith('tel:')) {
                        window.location.href = slide.primaryLink;
                      } else {
                        onOpenAppointment();
                      }
                    }}
                    className="flex items-center gap-2 bg-[#00A8B5] hover:bg-[#008791] text-white px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl hover:shadow-cyan-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    <span>{slide.primaryCta}</span>
                  </button>

                  <Link
                    to={slide.secondaryLink}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base border border-white/30 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
                  >
                    <span>{slide.secondaryCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-900/60 hover:bg-[#00A8B5] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer hidden sm:block"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-900/60 hover:bg-[#00A8B5] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer hidden sm:block"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              i === currentSlide ? 'w-8 bg-[#00A8B5]' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};