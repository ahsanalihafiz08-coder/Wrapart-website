import React from 'react';
import { Award, ShieldCheck, Sparkles, Scissors, Clock, Star, Flame, Building2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const highlights = [
    {
      icon: Award,
      title: 'Certified Master Installers',
      desc: 'Our Birmingham technicians are officially certified by 3M, Avery Dennison, and SunTek with over 10+ years of high-end automotive wrapping experience.',
    },
    {
      icon: ShieldCheck,
      title: 'Up to 10-Year Warranty',
      desc: 'Every wrap and PPF installation includes a comprehensive warranty covering peeling, bubbling, lifting, and color fading for complete peace of mind.',
    },
    {
      icon: Scissors,
      title: 'Computer-Cut Precision',
      desc: 'We utilize state-of-the-art digital CAD plotting software to pre-cut vinyl & PPF templates to your exact vehicle model. Zero razor blades touch your factory paint.',
    },
    {
      icon: Building2,
      title: 'Dust-Free Clean Room Facility',
      desc: 'Located at St Andrews Industrial Estate, Sydney Rd, our climate-controlled application bays feature HEPA air purification and anti-static lighting.',
    },
    {
      icon: Sparkles,
      title: 'Fully Tucked Edges',
      desc: 'We go above and beyond standard surface wrapping. Trims, badges, and light clusters are carefully removed to wrap vinyl fully around panel edges.',
    },
    {
      icon: Flame,
      title: 'Premium Materials Only',
      desc: 'We strictly stock top-tier cast films: 3M 2080, Avery Dennison Supreme, and SunTek Reaction. No cheap monomeric or low-grade vinyls ever.',
    },
    {
      icon: Clock,
      title: 'Rapid & Reliable Turnaround',
      desc: 'We adhere to promised deadlines with 24-hour post-cure bay resting ensuring your vehicle is returned flawless and ready for the road.',
    },
    {
      icon: Star,
      title: '4.7★ 5-Star Rated Reputation',
      desc: 'Trusted by over 1,000+ supercar, exotic, luxury, and fleet owners across Birmingham and the West Midlands with 146+ verified 5-star reviews.',
    },
  ];

  return (
    <section className="py-24 bg-[#0F0F0F] relative border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <Award className="w-4 h-4" />
            <span>The WRAPART Standard</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            WHY DISCERNING OWNERS <span className="text-[#B8FF3D]">CHOOSE US</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            We don't cut corners. We wrap them seamlessly. Discover why supercar enthusiasts and daily luxury drivers trust WRAPART in Birmingham.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#B8FF3D]/50 transition-all duration-300 group flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-black border border-[#B8FF3D]/40 text-[#B8FF3D] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#B8FF3D] group-hover:text-black transition-all">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-[#B8FF3D] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
