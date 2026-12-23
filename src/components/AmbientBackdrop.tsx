import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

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
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.3,
  });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 220,
    damping: 30,
    mass: 0.4,
  });

  // Velocity-reactive stretch & tilt so side orbs feel fluid when scrolling
  const orbStretch = useTransform(smoothVelocity, [-1800, 0, 1800], [1.1, 1, 1.1]);
  const dotSkew = useTransform(smoothVelocity, [-1800, 0, 1800], [-3, 0, 3]);

  // Smooth spring-damped GPU parallax for lightweight side decorations
  const dotTopLeftY = useTransform(smoothProgress, [0, 1], [0, -170]);
  const dotTopRightY = useTransform(smoothProgress, [0, 1], [0, 150]);
  const dotMidLeftY = useTransform(smoothProgress, [0, 1], [40, -180]);
  const dotBottomRightY = useTransform(smoothProgress, [0, 1], [60, -140]);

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

  const sparkleTopY = useTransform(smoothProgress, [0, 1], [0, 130]);
  const sparkleTopRotate = useTransform(smoothProgress, [0, 1], [0, 180]);
  const sparkleBottomY = useTransform(smoothProgress, [0, 1], [20, -150]);
  const sparkleBottomRotate = useTransform(smoothProgress, [0, 1], [0, -180]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden contain-layout">
      {/* Smooth pastel radial washes without expensive CSS blur() filters */}
      <div className="absolute -left-28 -top-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(244,190,212,0.52)_0%,rgba(244,198,214,0.18)_45%,transparent_72%)]" />
      <div className="absolute -right-24 top-[8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(232,188,214,0.38)_0%,rgba(213,176,192,0.14)_45%,transparent_72%)]" />
      <div className="absolute left-[20%] top-[32%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(250,214,226,0.34)_0%,rgba(232,220,248,0.15)_48%,transparent_72%)]" />
      <div className="absolute -left-20 top-[50%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(242,202,218,0.4)_0%,transparent_70%)]" />
      <div className="absolute right-[16%] top-[62%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(224,212,246,0.3)_0%,rgba(248,210,224,0.16)_48%,transparent_72%)]" />
      <div className="absolute -bottom-24 -right-20 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(242,186,208,0.48)_0%,rgba(235,204,218,0.16)_45%,transparent_72%)]" />

      {/* Subtle corner view-finder ticks */}
      <span className="absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#1A1D46]/18" />
      <span className="absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#1A1D46]/18" />
      <span className="absolute bottom-5 left-5 h-3.5 w-3.5 border-b border-l border-[#1A1D46]/18" />
      <span className="absolute bottom-5 right-5 h-3.5 w-3.5 border-b border-r border-[#1A1D46]/18" />

      {/* Scroll-reactive editorial dot matrices on side margins */}
      <motion.div
        style={reduceMotion ? undefined : { y: dotTopLeftY, skewY: dotSkew }}
        className="hidden md:block absolute left-6 top-16 will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotTopRightY, skewY: dotSkew }}
        className="hidden lg:block absolute right-5 top-[15%] will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotMidLeftY, skewY: dotSkew }}
        className="hidden lg:block absolute left-6 top-[53%] will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>
      <motion.div
        style={reduceMotion ? undefined : { y: dotBottomRightY, skewY: dotSkew }}
        className="hidden lg:block absolute right-6 bottom-20 will-change-transform"
      >
        <DotGrid cols={4} rows={6} />
      </motion.div>

      {/* Scroll-reactive 3D pearl/glass spheres & prisms */}
      <motion.div
        style={reduceMotion ? undefined : { y: orbTopCenterY, scaleY: orbStretch }}
        className="hidden sm:block absolute left-[48%] top-[76px] will-change-transform"
      >
        <div className="glass-orb h-6 w-6" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbTopRightY, x: orbTopRightX, scaleY: orbStretch }}
        className="hidden md:block absolute right-3 top-[22%] will-change-transform"
      >
        <div className="glass-orb h-12 w-12" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: gemMidRightY, rotate: gemMidRightRotate }}
        className="hidden lg:block absolute right-[3%] top-[32%] will-change-transform"
      >
        <div className="glass-gem h-5 w-5" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbMidLeftY, x: orbMidLeftX, scaleY: orbStretch }}
        className="hidden lg:block absolute left-[3%] top-[38%] will-change-transform"
      >
        <div className="glass-orb h-8 w-8" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbMidRightY, scaleY: orbStretch }}
        className="hidden lg:block absolute right-[2.5%] top-[53%] will-change-transform"
      >
        <div className="glass-orb h-10 w-10" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: gemBottomLeftY, rotate: gemBottomLeftRotate }}
        className="hidden lg:block absolute left-[4%] bottom-[26%] will-change-transform"
      >
        <div className="glass-gem h-6 w-6" />
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: orbBottomRightY, x: orbBottomRightX, scaleY: orbStretch }}
        className="hidden md:block absolute right-[6%] bottom-[17%] will-change-transform"
      >
        <div className="glass-orb h-12 w-12" />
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
