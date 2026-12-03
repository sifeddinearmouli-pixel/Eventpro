/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailView } from './components/ServiceDetailView';
import {
  ContactSection,
  Footer,
  GallerySection,
  PopularPackagesSection,
  TestimonialsSection,
  UpcomingEventsSection,
  WhyChooseSection,
} from './components/HomeSections';
import { StatsSection } from './components/StatsSection';
import { VenuesCarouselSection } from './components/VenuesCarouselSection';
import { BeforeAfterGallerySection } from './components/BeforeAfterGallerySection';
import { EventTimelineSection } from './components/EventTimelineSection';
import { LoadingScreen } from './components/LoadingScreen';
import { WelcomePromoModal } from './components/WelcomePromoModal';
import { BookingWizard } from './components/BookingWizard';
import { AuthModal } from './components/AuthModal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';

function MainRouter() {
  const { page, markIntroReady } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [showWelcomePromo, setShowWelcomePromo] = useState(false);
  const hasTriggeredPromoRef = useRef(false);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
    markIntroReady();
  }, [markIntroReady]);

  useEffect(() => {
    if (isLoading || hasTriggeredPromoRef.current) {
      return;
    }
    hasTriggeredPromoRef.current = true;
    const timer = window.setTimeout(() => {
      setShowWelcomePromo(true);
    }, 360);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#0A0A0A]">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      <AnimatePresence>
        {showWelcomePromo && (
          <WelcomePromoModal onClose={() => setShowWelcomePromo(false)} />
        )}
      </AnimatePresence>
      <Navbar />
      <main className="flex-1">
        {page === 'home' && (
          <>
            <HeroSection />
            <ServicesSection />
            <StatsSection />
            <VenuesCarouselSection />
            <UpcomingEventsSection />
            <PopularPackagesSection />
            <WhyChooseSection />
            <TestimonialsSection />
            <GallerySection />
            <BeforeAfterGallerySection />
            <EventTimelineSection />
            <ContactSection />
          </>
        )}

        {page === 'services' && <ServicesSection showAllByDefault />}
        {page === 'service-detail' && <ServiceDetailView />}
        {page === 'booking' && <BookingWizard />}
        {page === 'account' && <CustomerDashboard />}
        {page === 'admin' && <AdminDashboard />}
      </main>
      <Footer />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
