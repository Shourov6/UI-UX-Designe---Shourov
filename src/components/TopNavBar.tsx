import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface TopNavBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ activeSection, onNavigate, onResumeClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  // Smooth spring-damped scroll driver (0 -> 110px) so the header morphs continuously without snapping
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 260,
    damping: 32,
    mass: 0.3,
  });

  const navMaxWidth = useTransform(smoothScrollY, [8, 110], [1152, 720]);
  const navPadX = useTransform(smoothScrollY, [8, 110], [0, 14]);
  const navPadY = useTransform(smoothScrollY, [8, 110], [8, 6]);
  const navY = useTransform(smoothScrollY, [8, 110], [0, 4]);
  const glassOpacity = useTransform(smoothScrollY, [8, 95], [0, 1]);
  const glassScale = useTransform(smoothScrollY, [8, 95], [0.97, 1]);

  const navLinks = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleResumeClick = () => {
    setMobileMenuOpen(false);
    onResumeClick();
  };

  return (
    <>
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#1A1D46] via-[#C25982] to-[#D5B0B0] will-change-transform"
        />
      )}

      <motion.header
        id="main-nav"
        initial={reduceMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3 z-50 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <motion.nav
          aria-label="Global Navigation"
          style={
            reduceMotion
              ? undefined
              : {
                  maxWidth: navMaxWidth,
                  paddingLeft: navPadX,
                  paddingRight: navPadX,
                  paddingTop: navPadY,
                  paddingBottom: navPadY,
                  y: navY,
                }
          }
          className="pointer-events-auto relative mx-auto flex w-full items-center justify-between rounded-full will-change-transform"
        >
          {/* Dedicated Frosted Glass Pill Backdrop — fades & scales smoothly with scroll */}
          <motion.div
            aria-hidden="true"
            style={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: glassOpacity, scale: glassScale }
            }
            className="glass-pill pointer-events-none absolute inset-0 -z-10 rounded-full will-change-transform"
          />

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleLinkClick('hero')}
            className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-[#1A1D46] cursor-pointer focus:outline-none"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#1A1D46] text-xs font-bold text-[#F4F0EB]">
              S
            </span>
            <span className="text-[0.95rem] font-bold">Shourov</span>
          </motion.button>

          {/* Desktop Navigation Links */}
          <div className="relative hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 focus:outline-none cursor-pointer ${
                    isActive ? 'text-[#1A1D46] font-semibold' : 'text-[#5D5D73] hover:text-[#1A1D46]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0.5 left-4 right-4 h-[2px] rounded-full bg-[#C25982]/70"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
            <button
              onClick={handleResumeClick}
              className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#5D5D73] transition-colors duration-200 hover:text-[#1A1D46] focus:outline-none cursor-pointer"
            >
              Resume
            </button>
          </div>

          {/* Trailing Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleLinkClick('contact')}
              className="glass-btn-dark hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#F4F0EB] transition-all duration-200 sm:inline-flex cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleLinkClick('contact')}
              className="glass-btn-dark flex h-8 w-8 items-center justify-center rounded-full text-[#F4F0EB] sm:hidden cursor-pointer"
              aria-label="Contact"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-1.5 text-[#3B3B5E] hover:text-[#1A1D46] focus:outline-none md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-surface pointer-events-auto mt-2 flex flex-col gap-2 rounded-3xl px-5 py-4 md:hidden"
            >
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`rounded-xl px-3 py-2 text-left text-sm font-medium transition-all ${
                    activeSection === link.id
                      ? 'border border-[#C25982]/30 bg-[#FBEAF0] font-semibold text-[#1A1D46]'
                      : 'text-[#3B3B5E] hover:bg-[#1A1D46]/5'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                onClick={handleResumeClick}
                className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#3B3B5E] transition-all hover:bg-[#1A1D46]/5"
              >
                Resume
              </button>
              <button
                onClick={() => handleLinkClick('contact')}
                className="glass-btn-dark mt-1 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-center text-sm font-semibold text-[#F4F0EB]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
