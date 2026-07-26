import React from 'react';
import { Star, ShieldCheck, Trophy, Car } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      icon: Star,
      value: `${BUSINESS_INFO.rating}★`,
      label: 'Google Rating',
      subText: `From ${BUSINESS_INFO.reviewsCount}+ Verified Client Reviews`,
    },
    {
      icon: Car,
      value: '1,000s',
      label: 'Vehicles Transformed',
      subText: 'Supercars, Exotics, Luxury & Fleets',
    },
    {
      icon: ShieldCheck,
      value: '100%',
      label: 'Precision Guarantee',
      subText: 'Zero Blade Contact on Factory Paint',
    },
    {
      icon: Trophy,
      value: '10 Yrs',
      label: 'Max Warranty',
      subText: 'On SunTek & 3M Cast Applications',
    },
  ];

  return (
    <section className="py-10 sm:py-12 bg-gradient-to-r from-black via-[#141414] to-black border-t border-b border-[#B8FF3D]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/10 text-center hover:border-[#B8FF3D]/40 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#B8FF3D]/10 text-[#B8FF3D] flex items-center justify-center mx-auto mb-3">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="font-heading font-black text-3xl sm:text-4xl text-white mb-1">
                  {stat.value}
                </div>
                <div className="font-heading font-bold text-sm text-[#B8FF3D] uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-zinc-400">{stat.subText}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
