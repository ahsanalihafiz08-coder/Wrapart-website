import React from 'react';
import { BUSINESS_INFO } from '../data/wrapartData';
import { Phone, MapPin, Mail, Star, ExternalLink, ShieldCheck, ArrowUp, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Background Accent Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#B8FF3D]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top CTA Banner in Footer */}
        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-[#B8FF3D]/30 mb-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-[#B8FF3D]/10 text-[#B8FF3D] text-[11px] font-mono font-bold uppercase mb-2">
              <span>BIRMINGHAM'S #1 VEHICLE STYLING STUDIO</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
              READY TO TRANSFORM <span className="text-[#B8FF3D]">YOUR VEHICLE?</span>
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm">
              Book a consultation at our Sydney Road studio or get a free instant quote tailored to your exact make and model.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#B8FF3D]" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            <button
              onClick={(e) => {
                e.preventDefault();
                onOpenQuoteModal();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-sm tracking-wide shadow-[0_0_20px_rgba(184,255,61,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get Free Quote</span>
            </button>
          </div>
        </div>

        {/* Main Footer Links & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-black border border-[#B8FF3D] flex items-center justify-center font-heading font-black text-xl text-[#B8FF3D]">
                W
              </div>
              <span className="font-heading text-2xl font-black tracking-wider text-white">
                WRAP<span className="text-[#B8FF3D]">ART</span>
              </span>
            </a>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Ultra premium vehicle wrapping, self-healing paint protection film (PPF), window tinting, and bespoke automotive customisation in Birmingham, United Kingdom.
            </p>

            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold pt-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="text-white">4.7 / 5.0 Google Score</span>
              <span className="text-zinc-500">• 146+ Reviews</span>
            </div>

            {/* Official Brand Logo Icons for Social Media */}
            <div className="pt-2 flex items-center space-x-2.5">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                title="Follow WRAPART on Instagram"
                aria-label="Instagram"
                className="p-2.5 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white hover:scale-110 shadow-lg transition-all cursor-pointer transform"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                title="Watch WRAPART YouTube builds"
                aria-label="YouTube"
                className="p-2.5 rounded-xl bg-[#FF0000] text-white hover:scale-110 shadow-lg transition-all cursor-pointer transform"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                title="WRAPART Facebook Community"
                aria-label="Facebook"
                className="p-2.5 rounded-xl bg-[#1877F2] text-white hover:scale-110 shadow-lg transition-all cursor-pointer transform"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                title="WRAPART TikTok Studio Clips"
                aria-label="TikTok"
                className="p-2.5 rounded-xl bg-[#000000] border border-white/30 text-white hover:border-[#B8FF3D] hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all cursor-pointer transform flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.65 6.34 6.34 0 0 0 9.35 22a6.33 6.33 0 0 0 6.33-6.33V9.05a8.16 8.16 0 0 0 4.67 1.47V7.07a4.85 4.85 0 0 1-.76-.38z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-[#B8FF3D] pl-2">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><a href="#hero" className="hover:text-[#B8FF3D] transition-colors">Home</a></li>
              <li><a href="#visualizer" className="hover:text-[#B8FF3D] transition-colors">Visualiser / Estimator</a></li>
              <li><a href="#services" className="hover:text-[#B8FF3D] transition-colors">Our Services</a></li>
              <li><a href="#before-after" className="hover:text-[#B8FF3D] transition-colors">Before & After</a></li>
              <li><a href="#gallery" className="hover:text-[#B8FF3D] transition-colors">Portfolio Showcase</a></li>
              <li><a href="#process" className="hover:text-[#B8FF3D] transition-colors">6-Step Process</a></li>
              <li><a href="#reviews" className="hover:text-[#B8FF3D] transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-[#B8FF3D] transition-colors">FAQ & Care</a></li>
            </ul>
          </div>

          {/* Services Links (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-[#B8FF3D] pl-2">
              SERVICES
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Full Vehicle Wraps'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Full Vehicle Vinyl Wraps</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Paint Protection Film'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Paint Protection Film (PPF)</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Satin Colour Change'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Satin & Matte Colour Changes</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Window Tinting'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Ceramic Window Tinting</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Chrome Delete'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Chrome Delete & Dechrome</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Roof Wraps'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Gloss Black & Carbon Roof Wraps</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Commercial Fleets'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Commercial Fleet Branding</button></li>
              <li><button onClick={(e) => { e.preventDefault(); onOpenQuoteModal('Caliper Painting'); }} className="hover:text-[#B8FF3D] transition-colors text-left">Brake Caliper Refinishing</button></li>
            </ul>
          </div>

          {/* Studio Location (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-[#B8FF3D] pl-2">
              STUDIO LOCATION
            </h4>
            <div className="space-y-2.5 text-xs text-zinc-400">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#B8FF3D] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#B8FF3D] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white hover:text-[#B8FF3D] font-bold">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#B8FF3D] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </p>

              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[#B8FF3D] font-bold text-xs hover:border-[#B8FF3D] transition-colors"
                >
                  <span>Open Location in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} WRAPART UK. All Rights Reserved. Unit 4, St Andrews Industrial Estate, Birmingham B9 4QB.</p>

          <div className="flex items-center space-x-4">
            <a href="#hero" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#hero" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#B8FF3D] hover:text-black transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
