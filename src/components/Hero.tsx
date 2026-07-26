import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/wrapartData';
import { ShieldCheck, Star, Sparkles, ChevronDown, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="hero" 
      className="relative pt-16 pb-8 sm:pt-20 sm:pb-12 min-h-[520px] sm:min-h-[620px] lg:min-h-[680px] flex items-center justify-center overflow-hidden bg-black hero-slider"
    >
      {/* Background Slideshow Layer - Isolated for Crossfading Background Only */}
      <div 
        className="hero-slideshow absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={index}
              className={`hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.car}
                className="w-full h-full object-cover object-center"
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            </div>
          );
        })}

        {/* Solid Dark Background Overlay across the entire Hero slider container for 100% Text Legibility */}
        <div 
          className="absolute inset-0 z-10 pointer-events-none bg-black/70"
        />
      </div>

      {/* Main Content Overlay - Fixed & Stationary Layer */}
      <div className="hero-overlay relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-4">
        {/* Top Floating Category Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-black/90 border border-[#B8FF3D]/50 mb-2.5 sm:mb-4">
          <Award className="w-3.5 h-3.5 text-[#B8FF3D]" />
          <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white">
            BIRMINGHAM'S #1 LUXURY WRAPPING & PPF STUDIO
          </span>
        </div>

        {/* Dynamic Massive Heading */}
        <h1 className="font-heading text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase leading-tight sm:leading-[0.95] max-w-5xl mx-auto mb-2.5 sm:mb-4">
          PREMIUM VEHICLE WRAPPING <br />
          <span className="text-[#CCFF00]">
            FOR THOSE WHO EXPECT PERFECTION
          </span>
        </h1>

        {/* Subtitle - Solid High Contrast Pure White Text */}
        <p className="text-sm sm:text-lg text-white max-w-3xl mx-auto font-normal leading-relaxed mb-5 sm:mb-8 opacity-100">
          Transform your vehicle with world-class vinyl wraps, paint protection film (PPF), window tinting, and bespoke automotive styling at WRAPART in Birmingham.
        </p>

        {/* Action CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 mb-5 sm:mb-8">
          <button
            onClick={(e) => {
              e.preventDefault();
              onOpenQuoteModal();
            }}
            className="w-full sm:w-auto px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-xs sm:text-base tracking-wide transition-colors flex items-center justify-center space-x-2 sm:space-x-2.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 fill-black shrink-0" />
            <span className="whitespace-nowrap">Get Free Instant Quote</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          </button>

          <a
            href="#visualizer"
            className="w-full sm:w-auto px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-white/20 bg-black/80 hover:bg-white/10 text-white font-bold text-xs sm:text-base transition-colors flex items-center justify-center space-x-2 hover:border-[#B8FF3D]/50"
          >
            <span>Customiser / Visualiser</span>
          </a>

          <a
            href="#gallery"
            className="w-full sm:w-auto px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-white/20 bg-black/80 hover:bg-white/10 text-white font-bold text-xs sm:text-base transition-colors flex items-center justify-center space-x-2 hover:border-[#B8FF3D]/50 cursor-pointer"
          >
            <span>View Our Work</span>
          </a>
        </div>

        {/* Current Active Slide Car Indicator Tag */}
        <div className="flex justify-center mb-5 sm:mb-8">
          <div className="inline-flex items-center justify-center min-w-[280px] sm:min-w-[360px] max-w-[90vw] text-[10px] sm:text-xs text-zinc-300 font-mono bg-black/80 px-4 py-1.5 rounded-full border border-white/10 truncate">
            <span>CURRENT FEATURED BUILD:&nbsp;</span>
            <span className="text-[#B8FF3D] font-bold truncate">{HERO_SLIDES[currentSlide].car}</span>
          </div>
        </div>

        {/* Metric Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 max-w-5xl mx-auto">
          {/* Badge 1 */}
          <div className="glass-card p-4 rounded-xl text-left border border-white/10 hover:border-[#B8FF3D]/50 transition-colors">
            <div className="flex items-center space-x-2 text-amber-400 mb-1">
              <Star className="w-5 h-5 fill-amber-400" />
              <span className="font-heading font-bold text-lg text-white">4.7 / 5.0</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">146+ Verified Google Reviews</p>
          </div>

          {/* Badge 2 */}
          <div className="glass-card p-4 rounded-xl text-left border border-white/10 hover:border-[#B8FF3D]/50 transition-colors">
            <div className="flex items-center space-x-2 text-[#B8FF3D] mb-1">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-heading font-bold text-lg text-white">Up to 10 Yrs</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">Full Warranty Guarantee</p>
          </div>

          {/* Badge 3 */}
          <div className="glass-card p-4 rounded-xl text-left border border-white/10 hover:border-[#B8FF3D]/50 transition-colors">
            <div className="flex items-center space-x-2 text-[#B8FF3D] mb-1">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-heading font-bold text-lg text-white">100% Precision</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">Computer-Cut CAD Patterns</p>
          </div>

          {/* Badge 4 */}
          <div className="glass-card p-4 rounded-xl text-left border border-white/10 hover:border-[#B8FF3D]/50 transition-colors">
            <div className="flex items-center space-x-2 text-white mb-1">
              <Award className="w-5 h-5 text-[#B8FF3D]" />
              <span className="font-heading font-bold text-lg text-white">3M & SunTek</span>
            </div>
            <p className="text-xs text-zinc-400 font-medium">Master Certified Installers</p>
          </div>
        </div>
      </div>

      {/* Down Scroll Arrow */}
      <a
        href="#visualizer"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 p-2 text-zinc-400 hover:text-[#B8FF3D] transition-colors"
        aria-label="Scroll to content"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
};

