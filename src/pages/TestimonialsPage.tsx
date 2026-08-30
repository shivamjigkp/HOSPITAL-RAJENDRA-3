import React, { useState } from 'react';
import { Play, Quote } from 'lucide-react';
import { PATIENT_STORIES } from '../data/demoHospitalData';
import type { PatientStory } from '../data/demoHospitalData';
import { VideoStoryModal } from '../components/common/VideoStoryModal';

export const TestimonialsPage: React.FC = () => {
  const [activeStory, setActiveStory] = useState<PatientStory | null>(null);

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Patient Voices
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Patient Stories & Video Testimonials
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Real stories of healing, compassion, and surgical excellence at Rajendra Hospital.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PATIENT_STORIES.map((story) => (
            <div key={story.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between">
              <div className="relative h-52 overflow-hidden bg-slate-900 cursor-pointer" onClick={() => setActiveStory(story)}>
                <img src={story.thumbnail} alt={story.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#F36B21] text-white flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <span className="text-[10px] font-bold uppercase text-[#28B8B2]">{story.treatment}</span>
                <h3 className="font-bold text-base text-[#003B70] leading-snug">{story.title}</h3>
                <p className="text-xs text-slate-600 italic">"{story.fullQuote}"</p>
                <div className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-100">
                  {story.patientName} • {story.doctorName}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <VideoStoryModal story={activeStory} onClose={() => setActiveStory(null)} />
    </div>
  );
};