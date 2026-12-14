import React from 'react';
import { motion } from 'motion/react';
import { ChibiCutout, DollId } from './ChibiCutout';
import './Hero.css';

// every page header shows the Gallery's pair
const DOLLS: DollId[] = ['saree', 'cream'];

const LOOKS: Record<string, { color: string; words: [string, string] }> = {
  About: { color: '#8C78C9', words: ['OUR', 'STORY'] },
  Creations: { color: '#CC6E8F', words: ['SWEET', 'MAKES'] },
  Customization: { color: '#E0915E', words: ['MADE', 'FOR YOU'] },
  Gallery: { color: '#3F8F8A', words: ['LITTLE', 'MOMENTS'] },
  'How It Works': { color: '#8A3B3F', words: ['HOW IT', 'WORKS'] },
  Contact: { color: '#B9854A', words: ['SAY', 'HELLO'] },
};

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  currentPage: string;
  onNavigateHome: () => void;
  bgImage?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ badge, title, description, currentPage, onNavigateHome }) => {
  const look = LOOKS[currentPage] ?? LOOKS.Contact;
  const slide = (x: string, delay: number) => ({
    initial: { x, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden text-white text-center px-4 pt-24 pb-12"
      style={{ backgroundColor: look.color }}
    >
      <nav aria-label="Breadcrumb" className="mb-5 text-sm">
        <button onClick={onNavigateHome} className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer">
          Home
        </button>
        <span className="ml-3 opacity-90">{badge}</span>
      </nav>

      <div aria-hidden="true" className="relative w-full max-w-4xl h-[46vh] flex justify-center items-end">
        <motion.span {...slide('-60vw', 0.2)} className="page-word absolute right-[min(50%+0.35em,100%-2.7em)] top-0">
          {look.words[0]}
        </motion.span>
        <motion.div
          initial={{ y: '-80vh' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.95, delay: 0.5, ease: [0.2, 0.7, 0.25, 1] }}
          className="relative h-full aspect-[2/3] flex items-end drop-shadow-2xl"
        >
          <ChibiCutout dolls={DOLLS} label="" />
        </motion.div>
        <motion.span {...slide('60vw', 0.7)} className="page-word absolute left-[min(50%-0.95em,100%-4.3em)] bottom-0">
          {look.words[1]}
        </motion.span>
      </div>

      <h1 className="mt-8 text-3xl sm:text-5xl leading-tight tracking-tight max-w-3xl text-balance">{title}</h1>
      <p className="mt-3 text-base sm:text-lg font-light opacity-90 max-w-xl">{description}</p>
    </section>
  );
};
