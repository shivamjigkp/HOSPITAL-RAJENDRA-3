import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { BLOG_POSTS } from '../data/demoHospitalData';

export const BlogsPage: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = BLOG_POSTS.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-12 bg-slate-50">
      <div className="bg-[#00274D] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#28B8B2]/20 text-cyan-300 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#28B8B2]/40">
            Health Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Health Blogs & Doctor Insights
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
            Medical updates, preventive lifestyle advice, and disease awareness authored by Rajendra Hospital clinicians.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-[#003B70]/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400">
                    <span>{post.publishedDate}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-[#003B70] group-hover:text-[#28B8B2] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600">By <strong>{post.authorName}</strong></span>
                <Link to={`/blogs/${post.slug}`} className="font-bold text-[#28B8B2] hover:underline flex items-center gap-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};