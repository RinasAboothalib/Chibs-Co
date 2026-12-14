import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { bounds, ChibiCutout, DollId } from './ChibiCutout';
import './Hero.css';

interface HeroProps {
  onExploreClick: () => void;
  onCustomClick: () => void;
}

const VARIANTS: { category: string; color: string; name: string; spec: string; main: DollId[] }[] = [
  { category: 'Couples', color: '#9E3B46', name: 'Black & Red Florals', spec: 'Gold-rimmed glasses + Hand painted', main: ['redLady', 'redGent'] },
  { category: 'Devotional', color: '#6F8FB8', name: 'Sacred Heart & Our Lady', spec: 'Rosary detail + Gold trim', main: ['heart', 'lady'] },
  { category: 'Couples', color: '#CC6E8F', name: 'Suit & Florals', spec: 'Tailored suit + Rose print dress', main: ['suit', 'floral'] },
  { category: 'Weddings', color: '#B9606A', name: 'Wedding Keepsake', spec: 'Engraved wooden base + Hand painted', main: ['keepsake'] },
  { category: 'Couples', color: '#8C78C9', name: 'Mint & Teal', spec: 'Fine patterns + Hand painted', main: ['mint', 'teal'] },
  { category: 'Families', color: '#5B7FC7', name: 'Family Portrait Set', spec: 'Matched outfits + Every height', main: ['redDress', 'printDress', 'child'] },
  { category: 'Couples', color: '#E0915E', name: 'Maroon & Gold', spec: 'Gold detailing + Made to order', main: ['maroon', 'gold'] },
  { category: 'Couples', color: '#3F8F8A', name: 'Red & Cream', spec: 'Saree and shirt + Made with love', main: ['saree', 'cream'] },
];

const glide = [0.2, 0.7, 0.25, 1] as const;

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCustomClick }) => {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const dragStart = useRef<number | null>(null);
  const variant = VARIANTS[index];
  // as wide as the frame allows without growing taller than 540 units
  const { w, h } = bounds(variant.main);
  const width = Math.min(460, (540 * w) / h);

  const step = (dir: number) => setIndex((i) => (i + dir + VARIANTS.length) % VARIANTS.length);

  useEffect(() => {
    if (reduced) return;
    const timer = setTimeout(() => step(1), 5300);
    return () => clearTimeout(timer);
  }, [index, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight / 2) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const tilt = (x: number, y: number) => {
    section.current!.style.setProperty('--ry', `${x * 30}deg`);
    section.current!.style.setProperty('--rx', `${y * -12}deg`);
  };

  const enter = (delay: number) => ({ duration: reduced ? 0 : 0.95, delay: reduced ? 0 : delay, ease: glide });

  return (
    <section
      id="hero"
      ref={section}
      className="gloop"
      style={{ backgroundColor: variant.color }}
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('a, button')) dragStart.current = e.clientX;
      }}
      onPointerUp={(e) => {
        const dx = dragStart.current === null ? 0 : e.clientX - dragStart.current;
        dragStart.current = null;
        if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
      }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return;
        tilt(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
      }}
      onPointerLeave={() => tilt(0, 0)}
    >
      <h1 className="sr-only">Little Wooden Characters, Made Especially for You.</h1>

      <div className="gloop-frame">
        <motion.span aria-hidden="true" className="gloop-word gloop-sweet" initial={reduced ? false : { x: '-100vw' }} animate={{ x: 0 }} transition={enter(0.3)}>
          SWEET
        </motion.span>

        <div className="gloop-shadow" />

        <AnimatePresence>
          {/* drops in from the top, falls out through the bottom */}
          <motion.div
            key={`main-${index}`}
            className="gloop-main"
            style={{ '--w': width } as React.CSSProperties}
            initial={reduced ? false : { y: '-110vh' }}
            animate={{ y: 0 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { y: '110vh', transition: { duration: 0.7, ease: [0.5, 0, 0.9, 0.4] } }}
            transition={enter(0.3)}
          >
            <ChibiCutout dolls={variant.main} label={variant.name} />
            {variant.main[0] !== 'keepsake' && <div className="gloop-base" />}
          </motion.div>
        </AnimatePresence>

        <motion.span aria-hidden="true" className="gloop-word gloop-chibis" initial={reduced ? false : { x: '100vw' }} animate={{ x: 0 }} transition={enter(1)}>
          CHIBIS
        </motion.span>

        <div className="gloop-info">
          <span className="gloop-pill">{variant.category}</span>
          <motion.div key={index} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.4 }}>
            <h2>{variant.name}</h2>
            <p>{variant.spec}</p>
          </motion.div>
        </div>

        <p className="gloop-desc">
          Meet our Sweet Chibis — hand-painted wooden dolls created as meaningful gifts, keepsakes and charming additions to your workspace.
        </p>

        <div className="gloop-arrows">
          <button onClick={() => step(-1)} aria-label="Previous chibi">
            <ChevronLeft />
          </button>
          <button onClick={() => step(1)} aria-label="Next chibi">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="gloop-bar">
        <button onClick={onExploreClick} className="gloop-ghost">Explore Chibis</button>
        <button onClick={onCustomClick} className="gloop-ghost">Custom Order</button>
      </div>
    </section>
  );
};
