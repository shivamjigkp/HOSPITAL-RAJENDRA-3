import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Image as ImageIcon, 
  Sparkles, 
  ShieldCheck, 
  CalendarCheck, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { SITE_CONFIG } from '../data/demoHospitalData';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Infrastructure' | 'Operation Theatre' | 'Technology' | 'Community & Camps';
  image: string;
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hospital Main Exterior & Entrance',
    category: 'Infrastructure',
    image: '/gallery/hospital-premise.jpg',
    description: '100-Beded premier hospital premises located at Deoria Road, Near MMMUT, Gorakhpur.'
  },
  {
    id: 'gal-2',
    title: 'Holmium Laser Urology Suite',
    category: 'Technology',
    image: '/gallery/urology-laser.png',
    description: 'Advanced Holmium laser lithotripsy workstation for painless kidney stone fragmentation (PCNL / RIRS).'
  },
  {
    id: 'gal-3',
    title: '3D Laparoscopic Surgical Theatre',
    category: 'Operation Theatre',
    image: '/gallery/laparoscopy-ot.png',
    description: 'Modular positive-pressure OT equipped with 3D high-definition laparoscopic camera systems.'
  },
  {
    id: 'gal-4',
    title: 'Ultra-Clean Modular Operation Theatre',
    category: 'Operation Theatre',
    image: '/gallery/operation-theatre.png',
    description: 'HEPA filtered laminar airflow operating suite ensuring zero-infection surgical standards.'
  },
  {
    id: 'gal-5',
    title: 'Advanced Inpatient Facilities & ICU',
    category: 'Infrastructure',
    image: '/gallery/hospital-facility-1.jpg',
    description: 'Patient comfort suites, 24/7 ICU & Level-3 NICU newborn care units.'
  },
  {
    id: 'gal-6',
    title: 'Ayushman Bharat PM-JAY Helpdesk',
    category: 'Community & Camps',
    image: '/gallery/ayushman-bharat.jpg',
    description: 'Dedicated Ayushman Bharat facilitation desk providing 100% cashless treatment to beneficiaries.'
  },
  {
    id: 'gal-7',
    title: 'Free Health Screening & Awareness Camp',
    category: 'Community & Camps',
    image: '/gallery/ayushman-camp.jpg',
    description: 'Community health camp conducted by Rajendra Hospital clinical team across Purvanchal villages.'
  },
  {
    id: 'gal-8',
    title: 'Clinical Academic Symposium & Event',
    category: 'Community & Camps',
    image: '/gallery/hospital-event.jpg',
    description: 'Medical symposium and health awareness program led by Dr. Abhishek Yadav and senior faculty.'
  }
];

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalImage, setActiveModalImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Infrastructure', 'Operation Theatre', 'Technology', 'Community & Camps'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Banner */}
      <div className="bg-[#00274D] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>State-of-the-Art Infrastructure</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Rajendra Hospital Photo Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Take a visual tour of our modular operation theatres, Holmium laser lithotripsy systems, dialysis unit, and community health camps in Gorakhpur.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#003B70] text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalImage(item)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute top-3 right-3 bg-[#10B981] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                    {item.category}
                  </div>

                  <div className="absolute bottom-3 right-3 p-2 bg-white/20 hover:bg-white/40 text-white rounded-xl backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-base text-[#003B70] leading-snug group-hover:text-[#10B981] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#003B70]">
                <span>View High-Res Photo</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#10B981] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="bg-slate-900 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-700 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video max-h-[70vh] bg-black flex items-center justify-center">
              <img
                src={activeModalImage.image}
                alt={activeModalImage.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  {activeModalImage.category}
                </span>
                <h3 className="text-lg font-bold">{activeModalImage.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{activeModalImage.description}</p>
              </div>
              <button
                onClick={() => setActiveModalImage(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
