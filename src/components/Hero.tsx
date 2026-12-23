import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Play, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import type { HomeProjectFilter } from '../data/projects';

interface HeroProps {
  onExploreWork: () => void;
  activeProjectFilter: HomeProjectFilter;
  onProjectFilterChange: (filter: HomeProjectFilter) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  activeProjectFilter,
  onProjectFilterChange,
}) => {
  const [introOpen, setIntroOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 280, damping: 32, mass: 0.3 });

  const portraitY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const portraitOpacity = useTransform(smoothProgress, [0, 0.9], [1, 0.3]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, -34]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.25]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0]);
  const cueY = useTransform(smoothProgress, [0, 0.35], [0, 12]);

  const filters: Array<{ value: HomeProjectFilter; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'app', label: 'App' },
    { value: 'website', label: 'Website' },
    { value: 'dashboard', label: 'Dashboard' },
  ];

  useEffect(() => {
    if (!introOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIntroOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introOpen]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden px-4 pb-6 pt-20 sm:px-6 lg:px-8 lg:pt-24"
    >
      {/* Portrait & Organic Geometric Backdrop Stage */}
      <motion.div
        style={reduceMotion ? undefined : { y: portraitY, opacity: portraitOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] mx-auto h-[620px] max-w-[1320px] overflow-hidden will-change-transform lg:h-[680px]"
      >
        <img
          src="/images/hero-background.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-[74%_top] opacity-40 sm:opacity-60 lg:object-center lg:opacity-100"
        />
        {/* Soft readability fade on mobile/tablet & clean seamless edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4F0EB]/92 via-[#F4F0EB]/65 to-transparent lg:from-[#F4F0EB]/45 lg:via-transparent lg:to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-[#F4F0EB] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-[14%] bg-gradient-to-l from-[#F4F0EB] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#F4F0EB] via-[#F4F0EB]/75 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
          className="flex min-h-[430px] max-w-[540px] flex-col justify-center pb-10 pt-8 will-change-transform sm:min-h-[470px] lg:min-h-[520px] lg:pb-16"
        >
          <h1 className="mb-5 max-w-[500px] text-[36px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#1A1D46] sm:text-[46px] lg:text-[50px]">
            Shaping the future
            <br />
            with thoughtful
            <br />
            <span className="text-[#C25982]">design.</span>
          </h1>

          <p className="mb-7 max-w-[390px] text-[15px] leading-[1.6] text-[#5D5D73] sm:text-base">
            UI/UX Designer &amp; Developer, crafting meaningful digital experiences.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreWork}
              className="glass-btn-dark inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[13px] font-semibold text-[#F4F0EB] transition-all cursor-pointer"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIntroOpen(true)}
              className="glass-btn-light inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#1A1D46] transition-all cursor-pointer"
            >
              <span className="glass-chip grid h-6 w-6 place-items-center rounded-full !border-[#C25982]/35 !bg-[#FBEAF0]/85 text-[#C25982]">
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              <span>Watch Intro</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Center Scroll Down Cue */}
        <motion.div
          style={reduceMotion ? undefined : { opacity: cueOpacity, y: cueY }}
          className="relative z-20 -mt-2 mb-4 flex flex-col items-center justify-center will-change-transform"
        >
          <button
            type="button"
            onClick={onExploreWork}
            aria-label="Scroll down to featured projects"
            className="group flex flex-col items-center gap-1.5 text-[#3B3B5E] transition-colors hover:text-[#1A1D46] cursor-pointer focus:outline-none"
          >
            <span className="glass-chip grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 group-hover:translate-y-0.5">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#3B3B5E]">Scroll Down</span>
          </button>
        </motion.div>

        {/* Category Filter Bar */}
        <div id="services" className="relative z-20 flex justify-center">
          <div
            role="group"
            aria-label="Filter featured projects by category"
            className="glass-surface inline-grid w-full max-w-[430px] grid-cols-4 gap-1 rounded-full p-1.5"
          >
            {filters.map(({ value, label }) => {
              const isActive = activeProjectFilter === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    onProjectFilterChange(value);
                    onExploreWork();
                  }}
                  className={`flex h-9 items-center justify-center rounded-full text-xs font-semibold transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'glass-btn-dark text-[#F4F0EB]'
                      : 'text-[#3B3B5E] hover:bg-white/60 hover:text-[#1A1D46]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Watch Intro Modal */}
      <AnimatePresence>
        {introOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIntroOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1D46]/35 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="intro-modal-title"
              className="glass-surface relative w-full max-w-lg overflow-hidden rounded-[2rem] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                aria-label="Close introduction"
                className="glass-chip absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full text-[#3B3B5E] transition-colors hover:text-[#1A1D46] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="glass-chip mb-3 inline-flex items-center gap-1.5 rounded-full !bg-[#FBEAF0]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C25982]">
                <Sparkles className="h-3 w-3" />
                Quick Intro
              </span>

              <h2 id="intro-modal-title" className="text-2xl font-extrabold tracking-tight text-[#1A1D46]">
                Hi, I&apos;m Shourov
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5D5D73]">
                I&apos;m a UI/UX Designer &amp; Front-End Developer from Dhaka, Bangladesh. I specialize in turning complex workflows—from sovereign enterprise AI platforms and mobile banking to healthcare products—into clear, human-centered interfaces.
              </p>

              <div className="glass-card-inner mt-5 grid grid-cols-3 gap-3 rounded-2xl p-4 text-center">
                <div>
                  <p className="text-lg font-extrabold text-[#1A1D46]">38+</p>
                  <p className="text-[11px] text-[#5D5D73]">System Screens</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-[#C25982]">UI/UX</p>
                  <p className="text-[11px] text-[#5D5D73]">Product &amp; Systems</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-[#1A1D46]">Full</p>
                  <p className="text-[11px] text-[#5D5D73]">Design to Code</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIntroOpen(false)}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-[#5D5D73] hover:text-[#1A1D46] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntroOpen(false);
                    onExploreWork();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A1D46] px-5 py-2.5 text-xs font-semibold text-[#F4F0EB] shadow-[0_8px_20px_rgba(26,29,70,0.2)] cursor-pointer"
                >
                  Explore Featured Work
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
