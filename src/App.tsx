import React, { useCallback, useEffect, useState } from 'react';
import { SLIDES_META } from './data/slidesMeta';
import { SlideShell } from './components/SlideShell';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { Slide01Cover } from './slides/Slide01Cover';
import { Slide02ProblemContract } from './slides/Slide02ProblemContract';
import { Slide03Cascade } from './slides/Slide03Cascade';
import { Slide04Parallelism } from './slides/Slide04Parallelism';
import { Slide05Benchmark } from './slides/Slide05Benchmark';
import { Slide06Ec2Memory } from './slides/Slide06Ec2Memory';
import { Slide07FlociK8s } from './slides/Slide07FlociK8s';
import { Slide08RealIntegration } from './slides/Slide08RealIntegration';
import { Slide09TestsCicd } from './slides/Slide09TestsCicd';
import { Slide10Closing } from './slides/Slide10Closing';

const SLIDE_COMPONENTS: React.FC[] = [
  Slide01Cover,
  Slide02ProblemContract,
  Slide03Cascade,
  Slide04Parallelism,
  Slide05Benchmark,
  Slide06Ec2Memory,
  Slide07FlociK8s,
  Slide08RealIntegration,
  Slide09TestsCicd,
  Slide10Closing,
];

export function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(SLIDE_COMPONENTS.length - 1, prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in restricted iframes; fail gracefully
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.code === 'Space') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((o) => !o);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'Escape') {
        setNotesOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, toggleFullscreen]);

  const ActiveSlide = SLIDE_COMPONENTS[currentIndex];
  const currentMeta = SLIDES_META[currentIndex];

  return (
    <>
      <SlideShell
        currentIndex={currentIndex}
        slides={SLIDES_META}
        onSelectSlide={setCurrentIndex}
        onPrev={goPrev}
        onNext={goNext}
        notesOpen={notesOpen}
        onToggleNotes={() => setNotesOpen((o) => !o)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => void toggleFullscreen()}
      >
        <ActiveSlide />
      </SlideShell>

      <SpeakerNotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        slide={currentMeta}
        totalSlides={SLIDES_META.length}
      />
    </>
  );
}

export default App;
