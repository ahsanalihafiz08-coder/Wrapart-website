import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/wrapartData';
import { MapPin, Phone, Mail, Clock, Send, Star, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactLocation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carDetails: '',
    service: 'Full Vehicle Wrap',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#B8FF3D]/10 border border-[#B8FF3D]/30 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-4 h-4" />
            <span>Visit Our Birmingham Studio</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            GET IN TOUCH WITH <span className="text-[#B8FF3D]">WRAPART</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Have questions or want to inspect our vinyl swatches in person? Drop by our Sydney Road facility or request an instant consultation call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Business Info & Studio Location (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address & Contact Details Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
              <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wide border-b border-white/10 pb-4">
                BIRMINGHAM STUDIO
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-zinc-300 hover:text-[#B8FF3D] transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-black border border-white/10 text-[#B8FF3D] group-hover:border-[#B8FF3D] transition-colors shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-heading font-bold text-base">Address Location</strong>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">{BUSINESS_INFO.address}</p>
                  </div>
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex items-start space-x-3 text-zinc-300 hover:text-[#B8FF3D] transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-black border border-white/10 text-[#B8FF3D] group-hover:border-[#B8FF3D] transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-heading font-bold text-base">Phone Hotline</strong>
                    <p className="text-xs text-zinc-400 mt-0.5">{BUSINESS_INFO.phone} (Direct Call)</p>
                  </div>
                </a>

                <div className="flex items-start space-x-3 text-zinc-300">
                  <div className="p-2.5 rounded-xl bg-black border border-white/10 text-[#B8FF3D] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block font-heading font-bold text-base">Email Enquiries</strong>
                    <p className="text-xs text-zinc-400 mt-0.5">{BUSINESS_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-zinc-300 pt-2 border-t border-white/10">
                  <div className="p-2.5 rounded-xl bg-black border border-white/10 text-[#B8FF3D] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <strong className="text-white block font-heading font-bold text-base mb-1">Opening Hours</strong>
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between text-xs py-0.5 text-zinc-400">
                        <span>{h.days}:</span>
                        <span className="text-white font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rating Footer */}
              <div className="p-4 rounded-2xl bg-black/60 border border-amber-400/30 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <div>
                    <span className="font-heading font-bold text-sm text-white block">4.7 / 5.0 Google Score</span>
                    <span className="text-[11px] text-zinc-400">146+ Verified Client Reviews</span>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-amber-400 text-black font-extrabold text-xs flex items-center space-x-1"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* Google Maps Interactive Frame */}
            <div className="glass-card rounded-3xl border border-white/10 overflow-hidden relative h-72 sm:h-80 group shadow-2xl">
              <iframe
                title="WRAPART Studio Birmingham Location Map"
                src="https://maps.google.com/maps?q=Unit+4,+St+Andrews+Industrial+Estate,+3+Sydney+Rd,+Birmingham+B9+4QB&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 left-3 right-3 bg-black/85 backdrop-blur-md p-3 rounded-2xl border border-white/15 flex items-center justify-between pointer-events-auto">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 rounded-lg bg-[#B8FF3D] text-black">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">WRAPART Studio</span>
                    <span className="text-[10px] text-zinc-400 block">Unit 4, 3 Sydney Rd, Birmingham</span>
                  </div>
                </div>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#B8FF3D] text-black font-extrabold text-[11px] hover:bg-[#a3eb25] transition-colors flex items-center space-x-1 shrink-0"
                >
                  <span>Open Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Message Contact Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10">
              <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wide mb-2">
                SEND AN ENQUIRY
              </h3>
              <p className="text-xs text-zinc-400 mb-8">
                Fill out the form below and our Birmingham master installation team will respond with a tailored quote within 2 hours.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#B8FF3D]/10 border border-[#B8FF3D] text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#B8FF3D] text-black flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-heading font-black text-2xl text-white uppercase">
                    ENQUIRY RECEIVED!
                  </h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto">
                    Thank you <strong className="text-white">{formData.name}</strong>. Our WRAPART Birmingham team has received your enquiry and will call or email you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', carDetails: '', service: 'Full Vehicle Wrap', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. James Vance"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +44 7700 900000"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. james@example.co.uk"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                        Vehicle Make & Model
                      </label>
                      <input
                        type="text"
                        value={formData.carDetails}
                        onChange={(e) => setFormData({ ...formData, carDetails: e.target.value })}
                        placeholder="e.g. 2023 Porsche 911 GT3"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                      Service Interested In
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-[#B8FF3D]"
                    >
                      <option value="Full Vehicle Wrap">Full Vehicle Vinyl Wrap</option>
                      <option value="Satin Colour Change">Satin / Matte Colour Change</option>
                      <option value="Paint Protection Film (PPF)">Paint Protection Film (PPF)</option>
                      <option value="Window Tinting">Window Tinting</option>
                      <option value="Chrome Delete & Roof">Chrome Delete & Roof Package</option>
                      <option value="Commercial Fleet">Commercial Fleet Branding</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-300 uppercase block mb-1.5">
                      Build Notes or Message
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify your target color, timeframe, or special requests..."
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-base tracking-wide shadow-[0_0_25px_rgba(184,255,61,0.3)] hover:shadow-[0_0_35px_rgba(184,255,61,0.5)] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Send className="w-5 h-5 fill-black" />
                    <span>Submit Enquiry To WRAPART</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
