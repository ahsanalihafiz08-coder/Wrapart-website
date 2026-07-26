import React, { useState } from 'react';
import { Sparkles, Shield, Palette, Car, Check, ArrowRight, RefreshCw, Calculator, Info } from 'lucide-react';
import { ConfiguratorState } from '../types';

interface ConfiguratorProps {
  onOpenQuoteWithConfig: (config: ConfiguratorState & { estimatedPrice: string }) => void;
}

export const VehicleConfigurator: React.FC<ConfiguratorProps> = ({ onOpenQuoteWithConfig }) => {
  const [config, setConfig] = useState<ConfiguratorState>({
    vehicleType: 'coupe',
    wrapType: 'satin_color',
    colorFinish: 'satin_nardo',
    tinting: 'dark_20',
    addCeramicCoating: true,
    addCalipers: false,
  });

  // Calculate pricing logic based on user choices
  const calculatePrice = () => {
    let base = 0;
    
    // Vehicle multiplier
    const multipliers = {
      supercar: 1.35,
      coupe: 1.0,
      sedan: 1.15,
      suv: 1.3,
      van: 1.25,
    };

    // Base service rates
    switch (config.wrapType) {
      case 'full_wrap':
        base = 1795;
        break;
      case 'satin_color':
        base = 1895;
        break;
      case 'ppf_front':
        base = 1250;
        break;
      case 'ppf_full':
        base = 2950;
        break;
      case 'dechrome':
        base = 450;
        break;
      case 'commercial':
        base = 950;
        break;
    }

    let calculated = base * multipliers[config.vehicleType];

    if (config.tinting !== 'none') calculated += 220;
    if (config.addCeramicCoating) calculated += 350;
    if (config.addCalipers) calculated += 280;

    const minPrice = Math.round(calculated * 0.95);
    const maxPrice = Math.round(calculated * 1.1);

    return {
      range: `£${minPrice.toLocaleString()} - £${maxPrice.toLocaleString()}`,
      duration: config.wrapType === 'ppf_full' || config.wrapType === 'satin_color' ? '4 - 5 Days' : '2 - 3 Days',
      warranty: config.wrapType.includes('ppf') ? '10 Years' : '7 Years',
    };
  };

  const estimated = calculatePrice();

  // Color mappings for visualizer
  const colorMap = {
    matte_black: { name: 'Matte Stealth Black', bg: '#121212', hex: '#1C1C1C', text: 'white' },
    satin_nardo: { name: 'Satin Nardo Grey', bg: '#5A626A', hex: '#68707A', text: 'white' },
    electric_lime: { name: 'Satin Electric Lime', bg: '#B8FF3D', hex: '#B8FF3D', text: 'black' },
    liquid_silver: { name: 'Liquid Metallic Silver', bg: '#D6D6D6', hex: '#E5E5E5', text: 'black' },
    midnight_purple: { name: 'Midnight Satin Purple', bg: '#3B185F', hex: '#4A1D78', text: 'white' },
    carbon: { name: '4D Forged Carbon Accent', bg: '#222222', hex: '#2B2B2B', text: 'white' },
  };

  return (
    <section 
      id="visualizer" 
      className="py-24 bg-[#0B0B0B] relative border-t border-b border-white/10 overflow-hidden custom-spec-builder"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#B8FF3D]/10 border border-[#B8FF3D]/30 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="w-4 h-4" />
            <span>Interactive Customiser & Cost Estimator</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            BUILD YOUR <span className="text-[#B8FF3D]">CUSTOM SPEC</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Configure your vehicle type, wrap finish, protection options, and instantly preview estimated investment and turnaround timeline.
          </p>
        </div>

        {/* Main Configurator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Options Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Vehicle Body Style */}
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#B8FF3D] text-black font-extrabold text-xs flex items-center justify-center">1</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                  Select Vehicle Category
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'coupe', label: 'Sports Coupe', icon: '🏎️' },
                  { id: 'supercar', label: 'Exotic / Supercar', icon: '🏁' },
                  { id: 'sedan', label: 'Executive Sedan', icon: '🚘' },
                  { id: 'suv', label: 'SUV / 4x4', icon: '🚙' },
                  { id: 'van', label: 'Commercial Van', icon: '🚐' },
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setConfig({ ...config, vehicleType: v.id as any })}
                    className={`p-3.5 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                      config.vehicleType === v.id
                        ? 'bg-[#B8FF3D]/15 border-[#B8FF3D] text-white'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="text-xl mb-1">{v.icon}</span>
                    <span className="text-xs font-bold uppercase">{v.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Primary Wrapping & PPF Service */}
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#B8FF3D] text-black font-extrabold text-xs flex items-center justify-center">2</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                  Select Primary Service
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'satin_color', title: 'Satin Colour Change Wrap', desc: 'Full body 3M / Avery Supreme Satin finish' },
                  { id: 'full_wrap', title: 'High-Gloss / Matte Vinyl Wrap', desc: 'Complete exterior transformation' },
                  { id: 'ppf_front', title: 'Front Impact PPF Shield', desc: 'Bumper, bonnet, wings & mirrors' },
                  { id: 'ppf_full', title: 'Full Body Self-Healing PPF', desc: 'Ultimate clear or stealth matte protection' },
                  { id: 'dechrome', title: 'Dechrome & Roof Package', desc: 'Window surrounds, grille & gloss roof' },
                  { id: 'commercial', title: 'Commercial Fleet Livery', desc: 'Custom business branding & graphics' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setConfig({ ...config, wrapType: s.id as any })}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      config.wrapType === s.id
                        ? 'bg-[#B8FF3D]/15 border-[#B8FF3D] text-white'
                        : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-bold text-sm text-white">{s.title}</span>
                      {config.wrapType === s.id && <Check className="w-4 h-4 text-[#B8FF3D]" />}
                    </div>
                    <p className="text-xs text-zinc-400">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Color Finish Swatches */}
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#B8FF3D] text-black font-extrabold text-xs flex items-center justify-center">3</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                  Select Finish Palette
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.entries(colorMap).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setConfig({ ...config, colorFinish: key as any })}
                    className={`p-3 rounded-xl border flex items-center space-x-3 transition-colors text-left cursor-pointer ${
                      config.colorFinish === key
                        ? 'border-[#B8FF3D] bg-white/10'
                        : 'border-white/10 bg-white/5 hover:border-white/30'
                    }`}
                  >
                    <span 
                      className="w-6 h-6 rounded-full border border-white/20 shrink-0" 
                      style={{ backgroundColor: val.bg }}
                    />
                    <span className="text-xs font-semibold text-zinc-200 truncate">{val.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Optional Styling Add-ons */}
            <div className="glass-card p-6 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#B8FF3D] text-black font-extrabold text-xs flex items-center justify-center">4</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                  Optional Enhancement Add-ons
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setConfig({ ...config, addCeramicCoating: !config.addCeramicCoating })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    config.addCeramicCoating
                      ? 'bg-[#B8FF3D]/15 border-[#B8FF3D] text-white'
                      : 'bg-white/5 border-white/10 text-zinc-400'
                  }`}
                >
                  <span>9H Ceramic Coat Layer</span>
                  {config.addCeramicCoating ? <Check className="w-4 h-4 text-[#B8FF3D]" /> : <span className="text-zinc-500">+£350</span>}
                </button>

                <button
                  onClick={() => setConfig({ ...config, tinting: config.tinting === 'none' ? 'dark_20' : 'none' })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    config.tinting !== 'none'
                      ? 'bg-[#B8FF3D]/15 border-[#B8FF3D] text-white'
                      : 'bg-white/5 border-white/10 text-zinc-400'
                  }`}
                >
                  <span>20% Rear Window Tint</span>
                  {config.tinting !== 'none' ? <Check className="w-4 h-4 text-[#B8FF3D]" /> : <span className="text-zinc-500">+£220</span>}
                </button>

                <button
                  onClick={() => setConfig({ ...config, addCalipers: !config.addCalipers })}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    config.addCalipers
                      ? 'bg-[#B8FF3D]/15 border-[#B8FF3D] text-white'
                      : 'bg-white/5 border-white/10 text-zinc-400'
                  }`}
                >
                  <span>Acid Caliper Painting</span>
                  {config.addCalipers ? <Check className="w-4 h-4 text-[#B8FF3D]" /> : <span className="text-zinc-500">+£280</span>}
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Live Rendered Visualizer Card & Summary (5 Cols sticky) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="glass-card p-6 rounded-3xl border border-[#B8FF3D]/30 relative overflow-hidden">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono text-zinc-400 flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B8FF3D]" />
                  <span>SPEC PREVIEW RENDER</span>
                </span>
                <span className="text-xs font-extrabold text-[#B8FF3D] bg-[#B8FF3D]/10 px-2.5 py-1 rounded-full uppercase">
                  WRAPART CONFIG
                </span>
              </div>

              {/* Dynamic Car Render Canvas Graphic */}
              <div className="my-6 py-8 px-4 bg-gradient-to-b from-zinc-950 via-[#111111] to-[#0A0A0A] rounded-2xl border border-white/10 relative flex flex-col items-center justify-center overflow-hidden">
                
                {/* Dynamic Ultra-Realistic Supercar Render SVG */}
                <div className="w-full h-48 sm:h-52 relative flex items-center justify-center transition-all duration-300">
                  <svg
                    viewBox="0 0 600 240"
                    className="w-full h-auto max-h-full object-contain"
                    style={{ width: '100%', height: 'auto', maxHeight: '100%', objectFit: 'contain' }}
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      {/* Body Metallic Gradient */}
                      <linearGradient id="bodyFinish" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={colorMap[config.colorFinish].bg} stopOpacity="1" />
                        <stop offset="50%" stopColor={colorMap[config.colorFinish].hex} stopOpacity="1" />
                        <stop offset="100%" stopColor={colorMap[config.colorFinish].bg} stopOpacity="0.8" />
                      </linearGradient>

                      {/* Carbon Fiber Roof Pattern / Color */}
                      <linearGradient id="roofFinish" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={config.wrapType === 'dechrome' || config.colorFinish === 'carbon' ? '#111111' : colorMap[config.colorFinish].hex} />
                        <stop offset="100%" stopColor={config.wrapType === 'dechrome' || config.colorFinish === 'carbon' ? '#222222' : colorMap[config.colorFinish].bg} />
                      </linearGradient>

                      {/* Glass Window Tint Gradient */}
                      <linearGradient id="glassTint" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={config.tinting !== 'none' ? '#0A0A0A' : '#334155'} stopOpacity={config.tinting !== 'none' ? '0.98' : '0.6'} />
                        <stop offset="100%" stopColor={config.tinting !== 'none' ? '#171717' : '#1E293B'} stopOpacity={config.tinting !== 'none' ? '0.92' : '0.4'} />
                      </linearGradient>

                      {/* Metallic Rim Silver Gradient */}
                      <linearGradient id="rimMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E2E8F0" />
                        <stop offset="50%" stopColor="#64748B" />
                        <stop offset="100%" stopColor="#0F172A" />
                      </linearGradient>

                      {/* Gloss Ceramic Reflection Flare */}
                      <linearGradient id="glossSheen" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                        <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.45" />
                        <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Ground Reflection & Soft Shadow */}
                    <ellipse cx="300" cy="212" rx="260" ry="14" fill="#000000" opacity="0.85" />
                    <ellipse cx="300" cy="210" rx="220" ry="8" fill="#B8FF3D" opacity="0.08" />

                    {/* Supercar Main Lower Splitter & Side Skirt */}
                    <path
                      d="M 55 185 L 110 188 L 490 188 L 545 182 Q 555 180 540 188 L 50 188 Z"
                      fill="#121212"
                      stroke="#27272A"
                      strokeWidth="1.5"
                    />

                    {/* Rear Wing / Spoiler Accent */}
                    <path
                      d="M 60 120 C 50 115 45 110 40 105 L 85 108 L 95 122 Z"
                      fill="#18181B"
                      stroke="rgba(255,255,255,0.2)"
                    />

                    {/* Main Supercar Body Shell */}
                    <path
                      d="M 45 170 C 42 155 58 135 85 125 C 120 112 180 92 245 84 C 325 76 400 88 450 115 C 495 130 535 145 552 165 C 560 175 548 185 510 185 L 90 185 C 60 185 48 178 45 170 Z"
                      fill="url(#bodyFinish)"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="1.5"
                    />

                    {/* Front Nose & Hood Scoop Lines */}
                    <path
                      d="M 420 120 C 460 128 510 148 540 162 C 510 160 440 142 410 138 Z"
                      fill="rgba(0,0,0,0.15)"
                    />

                    {/* Roof Pillar / Greenhouse Canopy */}
                    <path
                      d="M 185 112 C 220 82 290 66 375 74 C 420 78 448 98 460 112 L 440 118 C 425 102 398 84 365 80 C 295 72 235 88 198 116 Z"
                      fill="url(#roofFinish)"
                      stroke="rgba(255,255,255,0.15)"
                    />

                    {/* Glass Windscreen & Side Windows */}
                    <path
                      d="M 202 112 C 235 85 295 73 365 79 C 410 83 432 98 440 112 Z"
                      fill="url(#glassTint)"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="1"
                    />

                    {/* Side B-Pillar Window Divider */}
                    <line x1="310" y1="75" x2="320" y2="112" stroke="#0F172A" strokeWidth="4" />

                    {/* Aerodynamic Side Air Intake Vent */}
                    <path
                      d="M 220 135 C 240 135 255 145 260 165 C 230 168 210 155 205 140 Z"
                      fill="#09090B"
                      stroke="#27272A"
                    />

                    {/* Door Cut Seam Line */}
                    <path
                      d="M 320 112 Q 300 140 295 182"
                      stroke="rgba(0,0,0,0.4)"
                      strokeWidth="1.5"
                      fill="none"
                    />

                    {/* Front LED Headlight DRL Cluster */}
                    <path
                      d="M 515 152 Q 538 156 548 165 Q 525 163 505 158 Z"
                      fill="#B8FF3D"
                      filter="url(#headlightGlow)"
                    />
                    <path
                      d="M 520 154 L 545 164"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Ceramic Gloss Reflection Highlight Band */}
                    {config.addCeramicCoating && (
                      <path
                        d="M 100 130 C 200 100 350 90 510 145"
                        stroke="url(#glossSheen)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}

                    {/* Front Wheel Arch & Wheel Assembly */}
                    <g transform="translate(440, 180)">
                      {/* Wheel Arch Cutout */}
                      <circle cx="0" cy="0" r="38" fill="#0A0A0A" />
                      <circle cx="0" cy="0" r="34" fill="#18181B" stroke="#27272A" strokeWidth="3" />
                      
                      {/* Brake Disc */}
                      <circle cx="0" cy="0" r="26" fill="#3F3F46" stroke="#52525B" strokeDasharray="2,2" />

                      {/* High-Performance Caliper */}
                      <path
                        d="M -18 -18 C -10 -24 0 -25 10 -22 L 6 -12 C 0 -14 -8 -13 -12 -10 Z"
                        fill={config.addCalipers ? "#B8FF3D" : "#DC2626"}
                      />

                      {/* Alloy Rim Outer Lip */}
                      <circle cx="0" cy="0" r="24" fill="none" stroke="url(#rimMetal)" strokeWidth="3.5" />
                      <circle cx="0" cy="0" r="10" fill="#09090B" stroke="#52525B" />

                      {/* 5-Twin Spoke Geometry */}
                      {[0, 72, 144, 216, 288].map((angle, i) => (
                        <line
                          key={i}
                          x1="0"
                          y1="0"
                          x2={22 * Math.cos((angle * Math.PI) / 180)}
                          y2={22 * Math.sin((angle * Math.PI) / 180)}
                          stroke="url(#rimMetal)"
                          strokeWidth="2.5"
                        />
                      ))}
                    </g>

                    {/* Rear Wheel Arch & Wheel Assembly */}
                    <g transform="translate(150, 180)">
                      {/* Wheel Arch Cutout */}
                      <circle cx="0" cy="0" r="38" fill="#0A0A0A" />
                      <circle cx="0" cy="0" r="34" fill="#18181B" stroke="#27272A" strokeWidth="3" />
                      
                      {/* Brake Disc */}
                      <circle cx="0" cy="0" r="26" fill="#3F3F46" stroke="#52525B" strokeDasharray="2,2" />

                      {/* High-Performance Caliper */}
                      <path
                        d="M -18 -18 C -10 -24 0 -25 10 -22 L 6 -12 C 0 -14 -8 -13 -12 -10 Z"
                        fill={config.addCalipers ? "#B8FF3D" : "#DC2626"}
                      />

                      {/* Alloy Rim Outer Lip */}
                      <circle cx="0" cy="0" r="24" fill="none" stroke="url(#rimMetal)" strokeWidth="3.5" />
                      <circle cx="0" cy="0" r="10" fill="#09090B" stroke="#52525B" />

                      {/* 5-Twin Spoke Geometry */}
                      {[0, 72, 144, 216, 288].map((angle, i) => (
                        <line
                          key={i}
                          x1="0"
                          y1="0"
                          x2={22 * Math.cos((angle * Math.PI) / 180)}
                          y2={22 * Math.sin((angle * Math.PI) / 180)}
                          stroke="url(#rimMetal)"
                          strokeWidth="2.5"
                        />
                      ))}
                    </g>

                  </svg>
                </div>

                {/* Selected Color Badge overlay */}
                <div className="mt-2 inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-black/80 border border-white/10 text-xs text-zinc-300 backdrop-blur-md">
                  <span className="w-3 h-3 rounded-full border border-white/30 shadow-sm" style={{ backgroundColor: colorMap[config.colorFinish].bg }} />
                  <span className="font-bold text-white tracking-wide">{colorMap[config.colorFinish].name}</span>
                </div>
              </div>

              {/* Price & Turnaround Summary Box */}
              <div className="space-y-4 pt-2">
                <div className="bg-black/60 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase text-zinc-400 font-medium block">Estimated Price Range</span>
                    <span className="font-heading text-2xl font-black text-[#B8FF3D]">{estimated.range}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs uppercase text-zinc-400 font-medium block">Turnaround</span>
                    <span className="font-heading text-sm font-bold text-white">{estimated.duration}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-zinc-300">
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-[#B8FF3D] shrink-0" />
                    <span>{estimated.warranty} Warranty</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#B8FF3D] shrink-0" />
                    <span>0 Blade Contact</span>
                  </div>
                </div>

                {/* Submit Action Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onOpenQuoteWithConfig({ ...config, estimatedPrice: estimated.range });
                  }}
                  className="w-full py-3.5 px-2.5 sm:px-4 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-[12px] sm:text-sm tracking-tight sm:tracking-wide shadow-[0_0_20px_rgba(184,255,61,0.3)] hover:shadow-[0_0_30px_rgba(184,255,61,0.5)] transition-all flex items-center justify-center space-x-1.5 sm:space-x-2 cursor-pointer transform hover:-translate-y-0.5 leading-tight text-center"
                >
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black shrink-0" />
                  <span className="font-extrabold whitespace-nowrap sm:whitespace-normal">Request Quote For This Spec</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>

                <p className="text-[11px] text-center text-zinc-500 font-mono">
                  *Exact price confirmed after initial vehicle paint inspection at Sydney Rd studio.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
