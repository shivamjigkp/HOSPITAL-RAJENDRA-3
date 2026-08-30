import React, { useEffect } from 'react';
import { X, Play, Heart, Award, ShieldCheck, MapPin } from 'lucide-react';
import type { PatientStory } from '../../data/demoHospitalData';

interface VideoStoryModalProps {
  story: PatientStory | null;
  onClose: () => void;
}

export const VideoStoryModal: React.FC<VideoStoryModalProps> = ({ story, onClose }) => {
  if (!story) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Player */}
        <div className="aspect-video bg-black w-full">
          <iframe
            src={`${story.videoUrl}?autoplay=1`}
            title={story.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Story Metadata */}
        <div className="p-6 text-white space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#28B8B2]">
            {story.treatment} • {story.hospitalName}
          </span>
          <h3 className="text-lg font-bold text-white">{story.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed italic">
            "{story.fullQuote}"
          </p>
          <div className="text-xs font-semibold text-slate-400 pt-1">
            Patient: <strong className="text-white">{story.patientName} (Age {story.age})</strong> • Attending: <strong className="text-[#28B8B2]">{story.doctorName}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};