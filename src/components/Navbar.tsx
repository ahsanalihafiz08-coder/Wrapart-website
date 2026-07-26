import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Star, Menu, X, ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

interface NavbarProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let scrolled = false;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isPast = window.scrollY > 20;
          if (isPast !== scrolled) {
            scrolled = isPast;
            setIsScrolled(isPast);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Visualizer', href: '#visualizer' },
    { name: 'Services', href: '#services' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main Glass Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'glass-panel py-2.5 shadow-2xl border-b border-white/10 bg-black/90 backdrop-blur-xl' 
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-2 group cursor-pointer">
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black border border-[#B8FF3D]/40 flex items-center justify-center font-heading font-black text-lg sm:text-xl text-[#B8FF3D] tracking-tighter group-hover:border-[#B8FF3D] group-hover:shadow-[0_0_15px_rgba(184,255,61,0.4)] transition-all">
                W
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#B8FF3D] rounded-full animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-black tracking-wider text-white flex items-center">
                WRAP<span className="text-[#B8FF3D]">ART</span>
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-zinc-400 font-semibold -mt-1">
                BIRMINGHAM UK
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-7 text-sm font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#B8FF3D] transition-colors relative py-1 cursor-pointer after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#B8FF3D] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Buttons & Mobile Toggle */}
          <div className="flex items-center space-x-2">
            {/* Phone Quick Call Icon Button */}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs flex items-center space-x-1.5 transition-all hover:border-[#B8FF3D]/50 cursor-pointer shrink-0"
              title="Call Studio"
              aria-label="Call studio"
            >
              <Phone className="w-3.5 h-3.5 text-[#B8FF3D]" />
              <span className="text-xs font-bold">Call</span>
            </a>

            {/* Instant Quote Mini Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                onOpenQuoteModal();
              }}
              className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-xs tracking-wider uppercase shadow-[0_0_12px_rgba(184,255,61,0.25)] hover:shadow-[0_0_20px_rgba(184,255,61,0.4)] transition-all flex items-center space-x-1 cursor-pointer transform hover:-translate-y-0.5 shrink-0"
              aria-label="Get Free Quote"
            >
              <Sparkles className="w-3 h-3 fill-black" />
              <span>Quote</span>
            </button>

            {/* Hamburger Menu Toggle (Visible on screens < xl) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-200 hover:text-white hover:border-[#B8FF3D]/40 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#B8FF3D]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[56px] bg-[#0B0B0B]/98 backdrop-blur-2xl z-40 border-t border-white/10 flex flex-col p-6 overflow-y-auto">
          <div className="flex flex-col space-y-4 mb-8">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-zinc-400">
              <span className="flex items-center space-x-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-white font-bold">{BUSINESS_INFO.rating}</span> Rating ({BUSINESS_INFO.reviewsCount}+ Reviews)
              </span>
              <span className="text-[#B8FF3D] font-mono">BIRMINGHAM STUDIO</span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-heading font-semibold text-zinc-200 hover:text-[#B8FF3D] py-2 border-b border-white/5 flex items-center justify-between group"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-[#B8FF3D] transition-colors" />
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-3 pt-4 border-t border-white/10">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full py-3.5 rounded-xl border border-white/20 bg-white/5 text-white font-bold text-center flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5 text-[#B8FF3D]" />
              <span>Call Us: {BUSINESS_INFO.phone}</span>
            </a>

            <button
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full py-4 rounded-xl bg-[#B8FF3D] text-black font-extrabold text-center text-base shadow-[0_0_20px_rgba(184,255,61,0.3)] flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5 fill-black" />
              <span>Get Free Instant Quote</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
