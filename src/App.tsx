import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

// Dynamic Lazy-Loaded Heavy Components
const VehicleConfigurator = lazy(() =>
  import('./components/VehicleConfigurator').then((m) => ({ default: m.VehicleConfigurator }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const BeforeAfterSlider = lazy(() =>
  import('./components/BeforeAfterSlider').then((m) => ({ default: m.BeforeAfterSlider }))
);
const PortfolioGallery = lazy(() =>
  import('./components/PortfolioGallery').then((m) => ({ default: m.PortfolioGallery }))
);
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactLocation = lazy(() =>
  import('./components/ContactLocation').then((m) => ({ default: m.ContactLocation }))
);
const AiChatWidget = lazy(() =>
  import('./components/AiChatWidget').then((m) => ({ default: m.AiChatWidget }))
);

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
}

const LazySection: React.FC<LazySectionProps> = ({ children, minHeight = 'min-h-[400px]' }) => {
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleForceRender = () => setShouldRender(true);
    window.addEventListener('force-lazy-render', handleForceRender, { passive: true });

    if (shouldRender) {
      return () => window.removeEventListener('force-lazy-render', handleForceRender);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('force-lazy-render', handleForceRender);
    };
  }, [shouldRender]);

  return (
    <div ref={containerRef} className={`w-full ${minHeight}`}>
      {shouldRender ? (
        <Suspense
          fallback={
            <div className={`w-full ${minHeight} bg-[#0F0F0F] border-t border-b border-white/5 animate-pulse flex items-center justify-center`}>
              <div className="h-6 w-36 bg-white/10 rounded-full" />
            </div>
          }
        >
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteInitialService, setQuoteInitialService] = useState<string | undefined>(undefined);
  const [quoteConfigData, setQuoteConfigData] = useState<any>(undefined);

  useEffect(() => {
    const handleHashAndNav = () => {
      window.dispatchEvent(new CustomEvent('force-lazy-render'));
    };
    window.addEventListener('hashchange', handleHashAndNav, { passive: true });
    window.addEventListener('popstate', handleHashAndNav, { passive: true });
    return () => {
      window.removeEventListener('hashchange', handleHashAndNav);
      window.removeEventListener('popstate', handleHashAndNav);
    };
  }, []);

  const handleOpenQuoteModal = (initialService?: string) => {
    setQuoteInitialService(initialService);
    setQuoteConfigData(undefined);
    setQuoteModalOpen(true);
  };

  const handleOpenQuoteWithConfig = (config: any) => {
    setQuoteInitialService(config.wrapType);
    setQuoteConfigData(config);
    setQuoteModalOpen(true);
  };

  return (
    <div className="h-auto min-h-screen w-full overflow-x-hidden bg-[#0B0B0B] text-white selection:bg-[#B8FF3D] selection:text-black font-sans antialiased">
      {/* Navigation */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      <main>
        {/* Hero Section (Eager loaded above the fold) */}
        <Hero onOpenQuoteModal={handleOpenQuoteModal} />

        {/* Stats Counter Bar (Eager loaded) */}
        <StatsCounter />

        {/* Interactive Customiser & Cost Estimator */}
        <LazySection minHeight="min-h-[600px]">
          <VehicleConfigurator onOpenQuoteWithConfig={handleOpenQuoteWithConfig} />
        </LazySection>

        {/* Services Section */}
        <LazySection minHeight="min-h-[500px]">
          <ServicesSection onOpenQuoteModal={handleOpenQuoteModal} />
        </LazySection>

        {/* Interactive Before & After Slider */}
        <LazySection minHeight="min-h-[500px]">
          <BeforeAfterSlider />
        </LazySection>

        {/* Why Choose WRAPART */}
        <WhyChooseUs />

        {/* Portfolio & Masonry Gallery */}
        <LazySection minHeight="min-h-[600px]">
          <PortfolioGallery onOpenQuoteModal={handleOpenQuoteModal} />
        </LazySection>

        {/* 6-Step Installation Process */}
        <ProcessTimeline />

        {/* Customer Reviews & Google Rating */}
        <LazySection minHeight="min-h-[400px]">
          <Testimonials />
        </LazySection>

        {/* FAQ Accordion */}
        <LazySection minHeight="min-h-[400px]">
          <FaqSection />
        </LazySection>

        {/* Contact & Studio Location */}
        <LazySection minHeight="min-h-[600px]">
          <ContactLocation />
        </LazySection>
      </main>

      {/* Footer */}
      <Footer onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Interactive Instant Quote Dialog */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialService={quoteInitialService}
        configData={quoteConfigData}
      />

      {/* Floating Action Dock (AI Assistant, Call, WhatsApp) */}
      <Suspense fallback={null}>
        <AiChatWidget onOpenQuoteModal={handleOpenQuoteModal} />
      </Suspense>
    </div>
  );
}
