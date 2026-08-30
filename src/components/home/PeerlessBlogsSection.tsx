import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Folder, ArrowRight } from 'lucide-react';
import { PeerlessSectionTitle } from '../common/PeerlessSectionTitle';
import { BLOG_POSTS } from '../../data/demoHospitalData';

export const PeerlessBlogsSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <PeerlessSectionTitle
            subtitle="Keeping You Well"
            title="Recent Blogs"
          />
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0F387A] hover:bg-[#00274D] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow self-start sm:self-auto transition-all transform hover:scale-105"
          >
            <span>View All Blogs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 space-y-3">
                  {/* Meta: Clock & Folder */}
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B90808]" />
                      <span>{post.publishedDate}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Folder className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{post.category}</span>
                    </span>
                  </div>

                  <hr className="border-slate-100" />

                  <h3 className="font-extrabold text-base text-[#0F387A] group-hover:text-[#B90808] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F387A] hover:bg-[#B90808] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-colors"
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
