import React from 'react';
import { PROCESS_STEPS } from '../data/wrapartData';
import { CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-[#0F0F0F] relative border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Precision Engineering Workflow</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            OUR 6-STEP <span className="text-[#B8FF3D]">PROCESS</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Every vehicle undergoes a meticulous multi-stage transformation in our Birmingham climate-controlled facility.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#B8FF3D]/50 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-heading font-black text-3xl text-white/20 group-hover:text-[#B8FF3D] transition-colors">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase text-[#B8FF3D] bg-[#B8FF3D]/10 px-2.5 py-1 rounded">
                    STAGE {idx + 1}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-1 group-hover:text-[#B8FF3D] transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs font-semibold text-[#B8FF3D] mb-3">{step.subtitle}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{step.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
                <span className="flex items-center space-x-1 text-[#B8FF3D]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="font-semibold text-zinc-300">Verified Quality</span>
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-zinc-600 hidden lg:block" />
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
