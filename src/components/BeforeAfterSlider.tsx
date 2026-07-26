import React, { useState, useRef, useCallback, useEffect } from 'react';
import { BEFORE_AFTER_PAIRS } from '../data/wrapartData';
import { Sparkles, ArrowLeftRight, Check, Shield } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState<number>(800);
  const containerRef = useRef<HTMLDivElement>(null);

  const activePair = BEFORE_AFTER_PAIRS[activeTab];

  // Measure container width accurately on mount, resize, and tab switch
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth, { passive: true });

    const observer = new ResizeObserver(() => {
      updateWidth();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateWidth);
      observer.disconnect();
    };
  }, [activeTab]);

  const animationFrameId = useRef<number | null>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }

      animationFrameId.current = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        let percentage = (x / rect.width) * 100;
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;
        setSliderPosition(percentage);
      });
    },
    []
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging && e.buttons !== 1) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="before-after" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Background Ambient Overlay */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <ArrowLeftRight className="w-4 h-4" />
            <span>Interactive Visual Proof</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            BEFORE & AFTER <span className="text-[#B8FF3D]">TRANSFORMATIONS</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Drag the interactive slider below to reveal the flawless precision of WRAPART transformations in our Birmingham studio.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {BEFORE_AFTER_PAIRS.map((pair, idx) => (
            <button
              key={pair.id}
              onClick={() => {
                setActiveTab(idx);
                setSliderPosition(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#B8FF3D] text-black shadow-[0_0_20px_rgba(184,255,61,0.3)]'
                  : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-white/30'
              }`}
            >
              {pair.vehicle}
            </button>
          ))}
        </div>

        {/* Interactive Image Slider Box */}
        <div className="glass-card p-4 sm:p-6 rounded-3xl border border-white/10 max-w-5xl mx-auto shadow-2xl">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h3 className="font-heading font-bold text-xl text-white uppercase">{activePair.title}</h3>
              <p className="text-xs text-zinc-400">{activePair.subtitle}</p>
            </div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#B8FF3D]/10 text-[#B8FF3D] text-xs font-mono font-bold">
              <Shield className="w-3.5 h-3.5" />
              <span>DRAG SLIDER LEFT / RIGHT</span>
            </div>
          </div>

          {/* Interactive Split Image Container */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative h-[280px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-white/10 bg-black touch-none"
          >
            {/* Background Image: AFTER (Right) */}
            <img
              src={activePair.afterImage}
              alt={activePair.afterTag}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              loading="eager"
              decoding="async"
            />
            
            {/* Tag Badge: AFTER (Top Right - Always Visible) */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-black/90 border border-[#B8FF3D]/60 text-[#B8FF3D] text-[10px] sm:text-xs font-extrabold tracking-wider uppercase pointer-events-none max-w-[45%] truncate">
              ✨ AFTER: {activePair.afterTag}
            </div>

            {/* Tag Badge: BEFORE (Top Left - Always Visible) */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-black/90 border border-white/20 text-zinc-200 text-[10px] sm:text-xs font-extrabold tracking-wider uppercase pointer-events-none max-w-[45%] truncate">
              BEFORE: {activePair.beforeTag}
            </div>

            {/* Foreground Clipped Image: BEFORE (Left) */}
            <div
              className="absolute inset-0 z-10 pointer-events-none transition-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={activePair.beforeImage}
                alt={activePair.beforeTag}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Vertical Divider Drag Bar */}
            <div
              className="absolute inset-y-0 z-30 w-1 bg-[#B8FF3D] pointer-events-none interactive-slider-control"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#B8FF3D] text-black flex items-center justify-center border-2 border-black">
                <ArrowLeftRight className="w-4 h-4 sm:w-5 sm:h-5 font-bold" />
              </div>
            </div>
          </div>

          {/* Details Bar below */}
          <div className="mt-4 p-4 rounded-xl bg-black/40 border border-white/5 flex items-center space-x-3 text-xs sm:text-sm text-zinc-300">
            <Sparkles className="w-5 h-5 text-[#B8FF3D] shrink-0" />
            <p><strong className="text-white">Build Details:</strong> {activePair.details}</p>
          </div>
        </div>

      </div>
    </section>
  );
};
