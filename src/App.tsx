import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import type { AdvisorBroBrief, ServiceCardData } from './data/siteData';
import { BootPreloader } from './components/BootPreloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ChapterRail } from './components/ChapterRail';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { CurtainWipeSection } from './components/CurtainWipeSection';
import { HeadlineRunwaySection } from './components/HeadlineRunwaySection';
import { ServicesRollSection } from './components/ServicesRollSection';
import { MethodologySection } from './components/MethodologySection';
import { BentoEdgeSection } from './components/BentoEdgeSection';
import { AdvisorBroSection } from './components/AdvisorBroSection';
import { FaqSection } from './components/FaqSection';
import { FoundersSection } from './components/FoundersSection';
import { PreFooterCta } from './components/PreFooterCta';
import { NodeFooter } from './components/NodeFooter';
import { AntiHypeAssistant } from './components/AntiHypeAssistant';
import { RebellionModal } from './components/RebellionModal';

export function App() {
  const [booted, setBooted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(null);
  const [advisorBrief, setAdvisorBrief] = useState<AdvisorBroBrief | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollTo = (target: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#000000]">
      {!booted && <BootPreloader onDone={() => setBooted(true)} />}
      <CustomCursor />

      <Navbar
        onOpenModal={() => setModalOpen(true)}
        onScrollTo={handleScrollTo}
      />
      <ChapterRail onScrollTo={handleScrollTo} />

      <main>
        <HeroSection
          onOpenModal={() => setModalOpen(true)}
          onScrollTo={handleScrollTo}
        />
        <MarqueeTicker />
        <CurtainWipeSection />
        <HeadlineRunwaySection />
        <ServicesRollSection
          onSelectService={(service) => setSelectedService(service)}
        />
        <MethodologySection />
        <BentoEdgeSection />
        <AdvisorBroSection
          onDeployProduct={(brief) => setAdvisorBrief(brief)}
        />
        <FaqSection />
        <FoundersSection />
        <PreFooterCta onOpenModal={() => setModalOpen(true)} />
      </main>

      <NodeFooter
        onScrollTo={handleScrollTo}
        onOpenModal={() => setModalOpen(true)}
      />

      <AntiHypeAssistant onOpenModal={() => setModalOpen(true)} />

      <RebellionModal
        isOpen={modalOpen}
        selectedService={selectedService}
        advisorBrief={advisorBrief}
        onClose={() => {
          setModalOpen(false);
          setSelectedService(null);
          setAdvisorBrief(null);
        }}
      />
    </div>
  );
}

export default App;
