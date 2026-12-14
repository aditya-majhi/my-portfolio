/*
 * Crimson Ember - Home Page
 * Full portfolio page assembling all sections
 * Design: Dark cinematic theme, coral/amber accents, glass cards,
 * interactive 3D particle field, kinetic typography, magnetic buttons,
 * liquid section dividers, ambient glow blobs
 */
import { useState, useCallback, useEffect } from 'react';
import { ParticleCanvas } from '@/components/ParticleCanvas';
import { CustomCursor } from '@/components/CustomCursor';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { Timeline } from '@/components/Timeline';
import { WorkSection } from '@/components/WorkSection';
import { TechStack } from '@/components/TechStack';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { AmbientBlobs } from '@/components/AmbientBlobs';
import { LiquidDivider } from '@/components/LiquidDivider';
// Ask my AI is intentionally disabled while the portfolio baseline is being pushed.
// import { DigitalTwinChat } from '@/components/DigitalTwinChat';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 768px)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = () => setIsDesktop(mediaQuery.matches);

    handleViewportChange();
    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative noise-overlay bg-background text-foreground overflow-x-hidden">
      {/* Loading screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Ambient background particles (subtle 2D layer for all sections) */}
      {isDesktop && <ParticleCanvas />}

      {/* Ambient floating blobs */}
      <AmbientBlobs />

      {/* Custom cursor */}
      {isDesktop && <CustomCursor />}

      {/* Scroll progress */}
      <ScrollProgress />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <LiquidDivider position="bottom" />
        <Timeline />
        <WorkSection />
        <LiquidDivider position="bottom" />
        <TechStack />
        <ContactSection />
        <Footer />
      </main>
      {/* Ask my AI is intentionally disabled for now. */}
      {/* <DigitalTwinChat /> */}
    </div>
  );
}
