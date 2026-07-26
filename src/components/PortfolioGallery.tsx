import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { GALLERY_PROJECTS } from '../data/wrapartData';
import { GalleryProject } from '../types';
import { Camera, Eye, X, ArrowRight, Sparkles, Check } from 'lucide-react';

interface GalleryProps {
  onOpenQuoteModal: (initialService?: string) => void;
}

export const PortfolioGallery: React.FC<GalleryProps> = ({ onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const filteredProjects = activeTab === 'all'
    ? GALLERY_PROJECTS
    : GALLERY_PROJECTS.filter(p => p.category === activeTab);

  const categories = [
    { id: 'all', name: 'All Builds' },
    { id: 'supercars', name: 'Supercars & Exotics' },
    { id: 'sports', name: 'Sports Cars' },
    { id: 'suv', name: 'SUVs & 4x4s' },
    { id: 'commercial', name: 'Commercial Fleets' },
  ];

  return (
    <section id="gallery" className="py-24 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#B8FF3D]/10 border border-[#B8FF3D]/30 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4" />
            <span>Our Work Speaks For Itself</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            PORTFOLIO & <span className="text-[#B8FF3D]">SHOWCASE</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Explore recent vehicle transformations completed inside our Sydney Road studio in Birmingham.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase transition-all ${
                activeTab === cat.id
                  ? 'bg-[#B8FF3D] text-black shadow-[0_0_20px_rgba(184,255,61,0.3)]'
                  : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-[#B8FF3D]/50 cursor-pointer group transition-all duration-300 flex flex-col relative"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/3] overflow-hidden bg-zinc-900">
                <img
                   src={project.image}
                   alt={project.title}
                   className="portfolio-card-img w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                  width={350}
                  height={260}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-mono font-bold uppercase text-black bg-[#B8FF3D] px-2.5 py-1 rounded">
                    {project.category}
                  </span>
                </div>

                {/* Eye Hover Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-black/80 border border-[#B8FF3D] text-[#B8FF3D] flex items-center justify-center shadow-xl">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-[#B8FF3D] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-300 truncate">{project.serviceType}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedProject && createPortal(
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto modal-overlay"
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
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div 
            className="glass-card max-w-4xl w-full rounded-3xl border border-white/20 overflow-hidden relative my-8 modal-container modal-card"
            style={{ position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              type="button"
              aria-label="Close modal"
              className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/80 border border-white/20 text-white hover:text-[#B8FF3D] transition-colors cursor-pointer modal-close-btn"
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
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              {/* Image Left */}
              <div className="md:col-span-7 relative h-72 md:h-full min-h-[340px]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info Right */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#121212]">
                <div>
                  <span className="text-xs font-mono font-bold uppercase text-[#B8FF3D] bg-[#B8FF3D]/10 px-3 py-1 rounded-full inline-block mb-3">
                    {selectedProject.category} BUILD
                  </span>
                  <h3 className="font-heading text-2xl font-black text-white mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mb-6">{selectedProject.description}</p>

                  <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500 font-medium">Service Applied:</span>
                      <span className="text-white font-bold">{selectedProject.serviceType}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500 font-medium">Finish & Material:</span>
                      <span className="text-[#B8FF3D] font-bold">{selectedProject.finish}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500 font-medium">Location Studio:</span>
                      <span className="text-white font-bold">WRAPART Birmingham</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 space-y-3">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      const service = selectedProject.serviceType;
                      setSelectedProject(null);
                      onOpenQuoteModal(service);
                    }}
                    className="w-full py-3.5 rounded-xl bg-[#B8FF3D] hover:bg-[#a3eb25] text-black font-extrabold text-sm flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(184,255,61,0.3)] transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 fill-black" />
                    <span>Quote For Similar Build</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>,
        document.body
      )}
    </section>
  );
};
