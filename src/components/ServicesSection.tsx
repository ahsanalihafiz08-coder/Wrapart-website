import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/wrapartData';
import { ShieldCheck, Clock, CheckCircle2, ArrowRight, Sparkles, Layers } from 'lucide-react';

interface ServicesProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const ServicesSection: React.FC<ServicesProps> = ({ onOpenQuoteModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredServices = activeCategory === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(s => s.category === activeCategory);

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'wrap', name: 'Vinyl & Colour Change' },
    { id: 'ppf', name: 'Paint Protection (PPF)' },
    { id: 'styling', name: 'Styling & Tinting' },
    { id: 'commercial', name: 'Commercial Fleets' },
  ];

  return (
    <section id="services" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#B8FF3D]/10 border border-[#B8FF3D]/30 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <Layers className="w-4 h-4" />
            <span>World-Class Automotive Services</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            EXPERT SERVICES & <span className="text-[#B8FF3D]">CUSTOMISATION</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Engineered using precision CAD plotting and master 3M & SunTek application techniques at our Birmingham facility.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#B8FF3D] text-black shadow-[0_0_20px_rgba(184,255,61,0.3)]'
                  : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-[#B8FF3D]/50 transition-all duration-300 flex flex-col group relative z-10"
            >
              {/* Card Image Header */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-zinc-900">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card-img w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={225}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none" />

                {service.popular && (
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#B8FF3D] text-black text-[10px] font-extrabold uppercase tracking-widest flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 fill-black" />
                    <span>MOST REQUESTED</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <span className="text-xs font-mono font-bold text-zinc-400 bg-black/90 px-2.5 py-1 rounded border border-white/10">
                    FROM {service.priceStarting}
                  </span>
                  <span className="text-xs font-bold text-[#B8FF3D] bg-black/90 px-2.5 py-1 rounded border border-[#B8FF3D]/30 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{service.warrantyYears} YRS WARRANTY</span>
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-heading text-xl font-bold text-white mb-1 group-hover:text-[#B8FF3D] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-[#B8FF3D] font-semibold mb-3">{service.tagline}</p>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 flex-1">{service.description}</p>

                {/* Features list */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#B8FF3D] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Info & Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                  <span className="text-[11px] text-zinc-400 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Time: {service.duration}</span>
                  </span>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenQuoteModal(service.title);
                    }}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-[#B8FF3D] text-white hover:text-black font-bold text-xs transition-all border border-white/10 hover:border-[#B8FF3D] flex items-center space-x-1.5 cursor-pointer relative z-10 pointer-events-auto"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

