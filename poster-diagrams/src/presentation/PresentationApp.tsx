import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './presentation.css';
import Slide1Title from './slides/Slide1Title';
import Slide2Problem from './slides/Slide2Problem';
import Slide3Overview from './slides/Slide3Overview';
import Slide4Pipeline from './slides/Slide4Pipeline';
import Slide5Results from './slides/Slide5Results';
import Slide6Conclusion from './slides/Slide6Conclusion';
import { exportMitraPptx } from '../slides/exportPptx';

const SLIDES = [
  { component: Slide1Title,    label: 'Title' },
  { component: Slide2Problem,  label: 'Problem' },
  { component: Slide3Overview, label: 'Overview' },
  { component: Slide4Pipeline, label: 'Pipeline' },
  { component: Slide5Results,  label: 'Results' },
  { component: Slide6Conclusion, label: 'Conclusion' },
];

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] as const } },
  exit: (dir: number) => ({ x: dir < 0 ? '100%' : '-100%', opacity: 0, scale: 0.96, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const } }),
};

const PresentationApp = ({ onBack }: { onBack: () => void }) => {
  const [[current, dir], setSlide] = useState([0, 0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [exporting, setExporting] = useState(false);

  const go = useCallback((newDir: number) => {
    setSlide(([cur]) => {
      const next = cur + newDir;
      if (next < 0 || next >= SLIDES.length) return [cur, newDir];
      return [next, newDir];
    });
  }, []);

  const goTo = (idx: number) => setSlide(([cur]) => [idx, idx > cur ? 1 : -1]);

  const toggleFs = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(-1); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFs(); }
    };
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFsChange); };
  }, [go, toggleFs]);

  const SlideComp = SLIDES[current].component;

  const handleExport = async () => {
    setExporting(true);
    try { await exportMitraPptx(); } finally { setExporting(false); }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: '#0d1117' }}>

      {/* Top bar */}
      <div className="p-topbar">
        <button className="p-topbar-btn back" onClick={onBack}>← Diagrams</button>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(247,250,252,0.6)', fontFamily: "'Space Grotesk',sans-serif" }}>
          MITRA Presentation
        </span>
        <span className="p-slide-counter">{current + 1} / {SLIDES.length} — {SLIDES[current].label}</span>
        <button className="p-topbar-btn pptx" onClick={handleExport} disabled={exporting}>
          {exporting ? 'Generating…' : '⬇ Export PPTX'}
        </button>
        <button className="p-topbar-btn fs" onClick={toggleFs}>
          {isFullscreen ? '⛶ Exit (F)' : '⛶ Fullscreen (F)'}
        </button>
      </div>

      {/* Slides */}
      <div style={{ position: 'absolute', inset: 0, paddingTop: 44 }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={current}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ position: 'absolute', inset: 0, paddingTop: 44 }}
          >
            <SlideComp />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav dots */}
      <nav className="p-nav">
        {SLIDES.map((s, i) => (
          <div
            key={s.label}
            className={`p-dot ${i === current ? 'active' : ''}`}
            title={s.label}
            onClick={() => goTo(i)}
          />
        ))}
      </nav>

      <p className="p-hint">← → arrow keys or space to navigate · F for fullscreen</p>
    </div>
  );
};

export default PresentationApp;
