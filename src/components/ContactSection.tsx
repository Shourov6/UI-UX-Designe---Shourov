import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export const ContactSection: React.FC = () => {
  const contactRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'end end'],
  });

  const waveX = useTransform(scrollYProgress, [0, 1], [-28, 16]);
  const bannerScale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  return (
    <section ref={contactRef} id="contact" aria-label="Contact Information" className="relative z-10 px-4 pb-14 pt-2 sm:px-6 lg:px-8">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={reduceMotion ? undefined : { scale: bannerScale }}
        className="contact-glass glass-surface group relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] px-6 py-8 will-change-transform sm:flex-row sm:items-center sm:px-10 md:px-12"
      >
        {/* Soft pink layered wave curves drifting subtly on scroll */}
        <motion.svg
          aria-hidden="true"
          style={reduceMotion ? undefined : { x: waveX }}
          viewBox="0 0 600 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[72%] opacity-80 will-change-transform"
        >
          <defs>
            <linearGradient id="ctaWave1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8DCE7" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#F5C9DA" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#F2B8CE" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="ctaWave2" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFF5F8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#F8D2E0" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path d="M120,220 C240,120 380,40 600,0 L600,220 Z" fill="url(#ctaWave1)" />
          <path d="M250,220 C340,150 470,110 600,125 L600,220 Z" fill="url(#ctaWave2)" />
        </motion.svg>

        <div className="relative z-10 flex items-center gap-4 sm:gap-5">
          <span aria-hidden="true" className="h-12 w-[2px] shrink-0 rounded-full bg-[#C25982]/60" />
          <h2 className="text-[26px] font-extrabold leading-[1.12] tracking-tight text-[#1A1D46] sm:text-[32px]">
            Let&apos;s create something
            <br />
            great <span className="text-[#C25982]">together.</span>
          </h2>
        </div>

        <a
          href="mailto:asrshourov999@gmail.com"
          className="glass-btn-dark group relative z-10 inline-flex shrink-0 items-center gap-2.5 rounded-full px-6 py-3 text-xs font-semibold text-[#F4F0EB] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25982] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFCF8]"
        >
          <span>Get in Touch</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
};
