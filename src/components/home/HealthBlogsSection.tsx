import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  BookOpen 
} from 'lucide-react';
import { BLOG_POSTS } from '../../data/demoHospitalData';

export const HealthBlogsSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8FAFC] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#28B8B2] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-100">
              Wellness & Awareness
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003B70] tracking-tight mt-2">
              Health Blogs
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
              Evidence-based health guidance and clinical insights authored by Rajendra Hospital medical specialists.
            </p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#28B8B2] hover:underline"
          >
            <span>View All Health Blogs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Large Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#003B70]/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {post.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.publishedDate}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-base text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="text-slate-600">
                  By <strong className="text-slate-900">{post.authorName}</strong>
                </div>
                <Link
                  to={`/blogs/${post.slug}`}
                  className="font-bold text-[#28B8B2] hover:underline flex items-center gap-1"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};