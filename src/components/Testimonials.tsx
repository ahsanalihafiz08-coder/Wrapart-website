import React, { useState } from 'react';
import { REVIEWS_LIST } from '../data/wrapartData';
import { Star, CheckCircle2, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const cardsPerPage = 3;

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? Math.max(0, REVIEWS_LIST.length - cardsPerPage) : Math.max(0, prev - 1)));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev >= REVIEWS_LIST.length - cardsPerPage ? 0 : prev + 1));
  };

  const visibleReviews = REVIEWS_LIST.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section id="reviews" className="py-16 sm:py-20 bg-[#0B0B0B] relative overflow-hidden border-t border-white/10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-amber-400/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Nav Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>4.7 / 5.0 Rating • 146+ Google Reviews</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
              CLIENT <span className="text-[#B8FF3D]">TESTIMONIALS</span>
            </h2>
            <p className="text-zinc-400 text-sm mt-1 max-w-xl">
              Verified feedback from supercar, sports car, and fleet owners at our Sydney Road studio in Birmingham.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={prevSlide}
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-[#B8FF3D] hover:text-black transition-all cursor-pointer"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-zinc-400 px-1">
              {startIndex + 1}-{Math.min(startIndex + cardsPerPage, REVIEWS_LIST.length)} of {REVIEWS_LIST.length}
            </span>
            <button
              onClick={nextSlide}
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-[#B8FF3D] hover:text-black transition-all cursor-pointer"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Compact Multi-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#B8FF3D]/40 transition-all flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#B8FF3D]/10 absolute top-4 right-4 pointer-events-none group-hover:text-[#B8FF3D]/20 transition-colors" />

              <div>
                {/* Rating & Verified Tag */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  {rev.verified && (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-[#B8FF3D]/10 text-[#B8FF3D] text-[10px] font-bold uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-heading font-bold text-sm text-white block">{rev.author}</span>
                  <span className="text-xs text-[#B8FF3D] font-medium block">{rev.vehicle}</span>
                  <span className="text-[10px] text-zinc-500">{rev.service}</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-zinc-500 bg-white/5 px-2 py-1 rounded">
                  GOOGLE
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
