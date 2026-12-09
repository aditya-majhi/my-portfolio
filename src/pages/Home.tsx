/*
 * Crimson Ember - Home Page
 * Full portfolio page assembling all sections
 * Design: Dark cinematic theme, coral/amber accents, glass cards,
 * interactive 3D particle field, kinetic typography, magnetic buttons,
 * liquid section dividers, ambient glow blobs
 */
import { useState, useCallback } from 'react';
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

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative noise-overlay bg-background text-foreground overflow-x-hidden">
      {/* Loading screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Ambient background particles (subtle 2D layer for all sections) */}
      <ParticleCanvas />

      {/* Ambient floating blobs */}
      <AmbientBlobs />

      {/* Custom cursor */}
      <CustomCursor />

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
    </div>
  );
}
