import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Sparkles, Send, CheckCircle2, ShieldCheck, Phone, Calculator } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  configData?: any;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialService,
  configData,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    service: initialService || 'Full Body Vinyl Wrap',
    timeframe: 'As soon as possible',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    const randomRef = `WA-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(randomRef);
    setSubmitted(true);
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 modal-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(0, 0, 0, 0.75)'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto modal-card modal-container"
        style={{ position: 'relative' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer modal-close-btn"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            left: 'auto',
            bottom: 'auto',
            zIndex: 50,
            cursor: 'pointer'
          }}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#B8FF3D] text-black flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(184,255,61,0.5)]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-heading font-black text-3xl text-white uppercase tracking-tight">
              QUOTE REQUEST CONFIRMED!
            </h3>

            <div className="inline-block px-4 py-2 rounded-xl bg-black border border-[#B8FF3D]/40 font-mono text-sm text-[#B8FF3D]">
              REFERENCE ID: <strong className="text-white">{bookingRef}</strong>
            </div>

            <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
              Thank you <strong className="text-white">{formData.name}</strong>. Our WRAPART Birmingham master installation team has received your enquiry for <strong className="text-[#B8FF3D]">{formData.service}</strong>.
            </p>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-400 text-left max-w-md mx-auto space-y-1">
              <p><strong className="text-white">Studio Hotline:</strong> {BUSINESS_INFO.phone}</p>
              <p><strong className="text-white">Location:</strong> Unit 4, St Andrews Industrial Estate, Sydney Rd, B9 4QB</p>
              <p><strong className="text-white">Response Time:</strong> Within 1-2 Hours during business hours.</p>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 rounded-xl bg-[#B8FF3D] text-black font-extrabold text-sm"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-2 text-[#B8FF3D] mb-2 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 fill-[#B8FF3D]" />
              <span>WRAPART BIRMINGHAM STUDIO</span>
            </div>

            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-2">
              REQUEST FREE <span className="text-[#B8FF3D]">INSTANT QUOTE</span>
            </h3>

            <p className="text-xs sm:text-sm text-zinc-400 mb-6">
              Provide your vehicle details below for a tailored estimate and material swatch consultation.
            </p>

            {/* Config summary banner if opened from configurator */}
            {configData && (
              <div className="p-3 mb-6 rounded-xl bg-[#B8FF3D]/10 border border-[#B8FF3D]/30 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <Calculator className="w-4 h-4 text-[#B8FF3D]" />
                  <span className="text-white font-semibold">Custom Spec Attached</span>
                </div>
                <span className="text-[#B8FF3D] font-mono font-bold">{configData.estimatedPrice}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. David Sterling"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +44 7800 123456"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. david@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Vehicle Year, Make & Model
                  </label>
                  <input
                    type="text"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    placeholder="e.g. 2024 McLaren 720S"
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#B8FF3D]"
                  >
                    <option value="Full Body Vinyl Wrap">Full Body Vinyl Wrap</option>
                    <option value="Satin Colour Change Wrap">Satin Colour Change Wrap</option>
                    <option value="Front Impact PPF Shield">Front Impact PPF Shield</option>
                    <option value="Full Body Self-Healing PPF">Full Body Self-Healing PPF</option>
                    <option value="Window Tinting">Window Tinting (Ceramic)</option>
                    <option value="Dechrome & Roof Package">Dechrome & Roof Package</option>
                    <option value="Commercial Fleet Branding">Commercial Fleet Branding</option>
                    <option value="Caliper & Wheel Refurbishment">Caliper & Wheel Refurbishment</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                    Preferred Timeframe
                  </label>
                  <select
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#B8FF3D]"
                  >
                    <option value="As soon as possible">As soon as possible</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="Next month">Next month</option>
                    <option value="Flexible / Just inquiring">Flexible / Just inquiring</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-300 uppercase block mb-1">
                  Additional Notes / Specific Finish Wishes
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Interested in Satin Nardo Grey with Gloss Black Dechrome trims..."
                  className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-base tracking-wide shadow-[0_0_25px_rgba(184,255,61,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-5 h-5 fill-black" />
                  <span>Send Quote Request</span>
                </button>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-zinc-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#B8FF3D]" />
                <span>No obligation quote • Guaranteed response within 2 hours</span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>,
    document.body
  );
};
