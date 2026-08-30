import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Quote, Star, ArrowRight, Play } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { PATIENT_STORIES } from '../../data/demoHospitalData';
import type { PatientStory } from '../../data/demoHospitalData';
import { VideoStoryModal } from '../common/VideoStoryModal';

export const PeerlessTestimonialsSection: React.FC = () => {
  const [activeStory, setActiveStory] = useState<PatientStory | null>(null);

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left 4 Cols: Title & View All */}
          <div className="lg:col-span-4 space-y-4">
            <PeerlessSectionTitle
              subtitle="Testimonials"
              title="What Our Patients Say"
            />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              A chorus of gratitude, sharing heartfelt recovery stories that highlight compassionate care, precise laser surgery, and clinical excellence at Rajendra Hospital.
            </p>
            <div className="pt-2">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F387A] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all transform hover:scale-105"
              >
                <span>View All Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 8 Cols: Patient Review Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PATIENT_STORIES.slice(0, 2).map((story) => (
              <div
                key={story.id}
                className="bg-[#F8FAFC] rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="p-6 space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-[#B90808] flex items-center justify-center">
                    <Quote className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-[#0F387A] line-clamp-1">
                    "{story.title}"
                  </h4>
                  <p className="text-xs text-slate-600 italic leading-relaxed line-clamp-4">
                    "{story.fullQuote}"
                  </p>
                </div>

                <div className="bg-[#FFF6E0] px-6 py-3.5 border-t border-[#F0E0B0] flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-xs text-[#0F387A]">{story.patientName}</h5>
                    <span className="text-[10px] font-semibold text-emerald-700">{story.treatment}</span>
                  </div>
                  <button
                    onClick={() => setActiveStory(story)}
                    className="p-2 rounded-xl bg-[#B90808] text-white hover:bg-[#9B0707] transition-colors cursor-pointer"
                    title="Watch Video Story"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <VideoStoryModal story={activeStory} onClose={() => setActiveStory(null)} />
    </section>
  );
};
