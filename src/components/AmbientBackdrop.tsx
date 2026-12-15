import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

const DotGrid: React.FC<{ cols?: number; rows?: number; className?: string }> = ({
  cols = 4,
  rows = 6,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none grid gap-2.5 opacity-45 ${className}`}
    style={{ gridTemplateColumns: `repeat(${cols}, 3px)` }}
  >
    {Array.from({ length: cols * rows }).map((_, i) => (
      <span key={i} className="h-[3px] w-[3px] rounded-full bg-[#8D7A8A]" />
    ))}
  </div>
);

export const AmbientBackdrop: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0005,
  });

  // Aurora washes parallax
  const washTopLeftY = useTransform(smoothProgress, [0, 1], [0, -140]);
  const washTopRightY = useTransform(smoothProgress, [0, 1], [0, 150]);
  const washMidY = useTransform(smoothProgress, [0, 1], [0, -190]);
  const washBottomY = useTransform(smoothProgress, [0, 1], [0, -120]);

  // Side dot-grid parallax
  const dotTopLeftY = useTransform(smoothProgress, [0, 1], [0, -170]);
  const dotTopRightY = useTransform(smoothProgress, [0, 1], [0, 150]);
  const dotMidLeftY = useTransform(smoothProgress, [0, 1], [40, -180]);
  const dotBottomRightY = useTransform(smoothProgress, [0, 1], [60, -140]);

  // Side glass orbs & prisms parallax + rotation
  const orbTopCenterY = useTransform(smoothProgress, [0, 1], [0, -120]);
  const orbTopRightY = useTransform(smoothProgress, [0, 1], [0, 190]);
  const orbTopRightX = useTransform(smoothProgress, [0, 1], [0, -18]);
  const gemMidRightY = useTransform(smoothProgress, [0, 1], [0, -210]);
  const gemMidRightRotate = useTransform(smoothProgress, [0, 1], [12, 165]);
  const orbMidLeftY = useTransform(smoothProgress, [0, 1], [30, -220]);
  const orbMidLeftX = useTransform(smoothProgress, [0, 1], [0, 16]);
  const orbMidRightY = useTransform(smoothProgress, [0, 1], [-20, 175]);
  const gemBottomLeftY = useTransform(smoothProgress, [0, 1], [50, -190]);
  const gemBottomLeftRotate = useTransform(smoothProgress, [0, 1], [-12, -155]);
  const orbBottomRightY = useTransform(smoothProgress, [0, 1], [40, -165]);
  const orbBottomRightX = useTransform(smoothProgress, [0, 1], [0, -14]);

  // Sparkles parallax + spin
  const sparkleTopY = useTransform(smoothProgress, [0, 1], [0, 130]);
  const sparkleTopRotate = useTransform(smoothProgress, [0, 1], [0, 180]);
  const sparkleBottomY = useTransform(smoothProgress, [0, 1], [20, -150]);
  const sparkleBottomRotate = useTransform(smoothProgress, [0, 1], [0, -180]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Layered soft pastel aurora washes shifting smoothly on scroll */}
      <motion.div
        style={reduceMotion ? undefined : { y: washTopLeftY }}
        className="absolute -left-28 -top-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(244,190,212,0.58)_0%,rgba(244,198,214,0.2)_52%,transparent_76%)] blur-2xl will-change-transform"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: washTopRightY }}
        className="absolute -right-24 top-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(232,188,214,0.44)_0%,rgba(213,176,192,0.16)_52%,transparent_76%)] blur-2xl will-change-transform"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: washMidY }}
        className="absolute left-[22%] top-[34%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(250,214,226,0.42)_0%,rgba(232,220,248,0.2)_52%,transparent_76%)] blur-3xl will-change-transform"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: washMidY }}
        className="absolute -left-20 top-[52%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(242,202,218,0.46)_0%,transparent_72%)] blur-2xl will-change-transform"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: washBottomY }}
        className="absolute right-[18%] top-[64%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(224,212,246,0.36)_0%,rgba(248,210,224,0.2)_54%,transparent_76%)] blur-3xl will-change-transform"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: washBottomY }}
        className="absolute -bottom-24 -right-20 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(242,186,208,0.54)_0%,rgba(235,204,218,0.2)_52%,transparent_76%)] blur-2xl will-change-transform"
      />

      {/* Subtle corner view-finder ticks */}
      <span className="absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#1A1D46]/18" />
      <span className="absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#1A1D46]/18" />
      <span className="absolute bottom-5 left-5 h-3.5 w-3.5 border-b border-l border-[#1A1D46]/18" />
      <span className="absolute bottom-5 right-5 h-3.5 w-3.5 border-b border-r border-[#1A1D46]/18" />

      {/* Scroll-reactive editorial dot matrices on side margins */}
      <motion.div
        style={reduceMotion ? undefined : { y: dotTopLeftY }}
        className="hidden md:block absolute left-6 top-16 will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotTopRightY }}
        className="hidden lg:block absolute right-5 top-[15%] will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotMidLeftY }}
        className="hidden lg:block absolute left-6 top-[53%] will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotBottomRightY }}
        className="hidden lg:block absolute right-6 bottom-20 will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>

      {/* Scroll-reactive translucent 3D pearl/glass spheres & prisms */}
      <motion.div
        style={reduceMotion ? undefined : { y: orbTopCenterY }}
        className="hidden sm:block absolute left-[48%] top-[76px] will-change-transform"
      >
        <div className="glass-orb animate-float-1 h-6 w-6" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbTopRightY, x: orbTopRightX }}
        className="hidden md:block absolute right-3 top-[22%] will-change-transform"
      >
        <div className="glass-orb animate-float-2 h-12 w-12" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: gemMidRightY, rotate: gemMidRightRotate }}
        className="hidden lg:block absolute right-[3%] top-[32%] will-change-transform"
      >
        <div className="glass-gem animate-float-3 h-5 w-5" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbMidLeftY, x: orbMidLeftX }}
        className="hidden lg:block absolute left-[3%] top-[38%] will-change-transform"
      >
        <div className="glass-orb animate-float-1 h-8 w-8" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbMidRightY }}
        className="hidden lg:block absolute right-[2.5%] top-[53%] will-change-transform"
      >
        <div className="glass-orb animate-float-1 h-10 w-10" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: gemBottomLeftY, rotate: gemBottomLeftRotate }}
        className="hidden lg:block absolute left-[4%] bottom-[26%] will-change-transform"
      >
        <div className="glass-gem animate-float-2 h-6 w-6" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbBottomRightY, x: orbBottomRightX }}
        className="hidden md:block absolute right-[6%] bottom-[17%] will-change-transform"
      >
        <div className="glass-orb animate-float-2 h-12 w-12" />
      </motion.div>

      {/* Scroll-reactive 4-point sparkle accents */}
      <motion.svg
        style={reduceMotion ? undefined : { y: sparkleTopY, rotate: sparkleTopRotate }}
        viewBox="0 0 24 24"
        className="hidden md:block absolute right-[9%] top-[19%] h-3.5 w-3.5 text-[#3B3B5E]/45 will-change-transform"
        fill="currentColor"
      >
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </motion.svg>

      <motion.svg
        style={reduceMotion ? undefined : { y: sparkleBottomY, rotate: sparkleBottomRotate }}
        viewBox="0 0 24 24"
        className="hidden md:block absolute right-[3.5%] bottom-[11.5%] h-3 w-3 text-[#B56D86]/55 will-change-transform"
        fill="currentColor"
      >
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </motion.svg>
    </div>
  );
};
