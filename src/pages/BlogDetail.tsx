import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  CalendarCheck,
  Sparkles
} from 'lucide-react';
import { BLOG_POSTS } from '../data/hospitalData';

interface BlogDetailProps {
  onOpenAppointment: () => void;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ onOpenAppointment }) => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(b => b.slug === slug || b.id === slug);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <div className="py-10 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <Link to="/blogs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A8B5] hover:underline mb-4">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Health Articles</span>
        </Link>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Article Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6">
          <span className="inline-block bg-[#00A8B5]/15 text-[#008791] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider">
            {post.category}
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F387A] tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0F387A] text-white flex items-center justify-center font-bold">
                {post.authorName.split(' ')[1]?.[0] || 'D'}
              </div>
              <div>
                <div className="font-bold text-slate-900">{post.authorName}</div>
                <div className="text-[11px] text-slate-500">{post.authorDesignation}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{post.publishedDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-xl h-[380px]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
          <div className="whitespace-pre-line">
            {post.content}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 mr-2">Tags:</span>
            {post.tags.map((tag, i) => (
              <span key={i} className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Booking Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0F387A] to-[#00A8B5] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl font-bold">Have Questions About Your Health?</h4>
            <p className="text-xs sm:text-sm text-cyan-100">Schedule an outpatient consultation with our medical specialists today.</p>
          </div>
          <button
            onClick={onOpenAppointment}
            className="px-6 py-3 rounded-xl bg-white text-[#0F387A] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors shadow shrink-0 cursor-pointer"
          >
            Book OPD Appointment
          </button>
        </div>
      </article>
    </div>
  );
};