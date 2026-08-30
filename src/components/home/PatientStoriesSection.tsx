import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Heart, 
  ArrowRight, 
  Quote, 
  Award,
  Video
} from 'lucide-react';
import { PATIENT_STORIES } from '../../data/demoHospitalData';
import type { PatientStory } from '../../data/demoHospitalData';

interface PatientStoriesSectionProps {
  onOpenVideoModal: (story: PatientStory) => void;
}

export const PatientStoriesSection: React.FC<PatientStoriesSectionProps> = ({ onOpenVideoModal }) => {
  const [selectedStory, setSelectedStory] = useState<PatientStory>(PATIENT_STORIES[0]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#28B8B2] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              Real Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Real Patients, Real Stories.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
              Watch inspiring recovery journeys from patients who received specialized surgical and medical treatment at Rajendra Hospital.
            </p>
          </div>

          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#28B8B2] hover:underline"
          >
            <span>View All Patient Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 2-Column Video Stories Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Large Video Thumbnail with Play Button */}
          <div className="lg:col-span-7 bg-[#001D38] rounded-3xl overflow-hidden shadow-2xl relative group">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={selectedStory.thumbnail}
                alt={selectedStory.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              {/* Central Glowing Play Button */}
              <button
                onClick={() => onOpenVideoModal(selectedStory)}
                aria-label="Play Patient Video Story"
                className="absolute inset-0 m-auto w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#F36B21] hover:bg-[#D95510] text-white flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all cursor-pointer border-4 border-white/30"
              >
                <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-white ml-1" />
              </button>

              <div className="absolute top-4 left-4 bg-[#28B8B2] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                Featured Recovery Story
              </div>
            </div>

            {/* Video Story Info Below */}
            <div className="p-6 sm:p-8 text-white space-y-3">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                {selectedStory.treatment} • {selectedStory.hospitalName}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                {selectedStory.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                "{selectedStory.fullQuote}"
              </p>
              <div className="pt-2 text-xs text-slate-400">
                Patient: <strong className="text-white">{selectedStory.patientName} (Age {selectedStory.age})</strong> • Treating Specialist: <strong className="text-[#28B8B2]">{selectedStory.doctorName}</strong>
              </div>
            </div>
          </div>

          {/* Right: Vertically Scrollable List of Smaller Stories */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-bold text-sm text-[#003B70] uppercase tracking-wider">
              More Patient Testimonials
            </h4>
            <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
              {PATIENT_STORIES.map((story) => (
                <div
                  key={story.id}
                  onClick={() => setSelectedStory(story)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center ${
                    selectedStory.id === story.id
                      ? 'bg-teal-50/70 border-[#28B8B2] shadow-md'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="relative w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                    <img
                      src={story.thumbnail}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-[#F36B21] text-white flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase text-[#28B8B2] block truncate">
                      {story.treatment}
                    </span>
                    <h5 className="font-bold text-xs text-[#003B70] line-clamp-2 leading-snug">
                      {story.title}
                    </h5>
                    <div className="text-[11px] text-slate-500 truncate">
                      {story.patientName} • {story.doctorName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};