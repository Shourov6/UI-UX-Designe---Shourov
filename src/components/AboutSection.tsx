import React from 'react';
import { ArrowRight, Code2, Cpu, Globe, PenTool, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  onKnowMore: () => void;
  onServiceClick?: (serviceId: 'ux-research' | 'ui-design' | 'product-design') => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onKnowMore, onServiceClick }) => {
  const capabilities = [
    {
      title: 'UI/UX Design',
      subtitle: 'User-Centered Design',
      icon: PenTool,
      serviceId: 'ui-design' as const,
    },
    {
      title: 'Web Development',
      subtitle: 'Modern Web Tech',
      icon: Code2,
      serviceId: 'product-design' as const,
    },
    {
      title: 'CMS Solutions',
      subtitle: 'Wix • Squarespace',
      icon: Globe,
      serviceId: 'ux-research' as const,
    },
    {
      title: 'AI/ML Integration',
      subtitle: 'Smart Solutions',
      icon: Cpu,
      serviceId: 'product-design' as const,
    },
  ];

  return (
    <section id="about" aria-label="About Shourov" className="relative z-10 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <div className="glass-surface relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] p-4 sm:p-5 lg:p-6">
        {/* Soft blush accent wash inside the About frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(247,204,220,0.55)_0%,transparent_70%)] blur-xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-0">
          {/* Creative Glassmorphic Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group/portrait relative flex items-end justify-center overflow-hidden rounded-[1.5rem] border border-white/85 bg-gradient-to-br from-[#FDE7EF] via-[#F7DCE8]/85 to-[#EFE8F6]/70 pt-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_14px_34px_rgba(26,29,70,0.07)] lg:col-span-4 lg:self-stretch"
          >
            {/* Animated ambient mesh glows */}
            <div
              aria-hidden="true"
              className="animate-pulse-glow pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(194,89,130,0.28)_0%,transparent_72%)] blur-xl"
            />
            <div
              aria-hidden="true"
              className="animate-pulse-glow pointer-events-none absolute -bottom-12 -right-8 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(26,29,70,0.16)_0%,rgba(181,109,134,0.18)_45%,transparent_74%)] blur-xl"
            />

            {/* Subtle architectural dot matrix */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 grid grid-cols-4 gap-2 opacity-35"
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="h-[3px] w-[3px] rounded-full bg-[#8D6B82]" />
              ))}
            </div>

            {/* Layered rotated glassmorphism backing cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-7 bottom-4 top-7 -rotate-3 rounded-[1.4rem] border border-white/75 bg-white/30 shadow-[0_8px_24px_rgba(26,29,70,0.05)] backdrop-blur-md transition-transform duration-500 group-hover/portrait:-rotate-6"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 bottom-3 top-9 rotate-2 rounded-[1.4rem] border border-white/85 bg-gradient-to-b from-white/55 via-white/25 to-[#FBE0EA]/35 shadow-[0_12px_30px_rgba(194,89,130,0.1)] backdrop-blur-lg transition-transform duration-500 group-hover/portrait:rotate-3"
            />

            {/* Concentric orbital halo rings behind portrait */}
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute top-10 h-56 w-56 rounded-full border border-dashed border-[#C25982]/30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 h-48 w-48 rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.68),rgba(251,224,234,0.22)_60%,transparent_78%)] shadow-[inset_0_0_24px_rgba(255,255,255,0.65)]"
            />

            {/* Floating 3D glass pearls & gem */}
            <div aria-hidden="true" className="glass-orb animate-float-1 pointer-events-none absolute left-5 top-14 h-7 w-7" />
            <div aria-hidden="true" className="glass-orb animate-float-2 pointer-events-none absolute right-6 bottom-20 h-9 w-9 opacity-90" />
            <div aria-hidden="true" className="glass-gem animate-float-3 pointer-events-none absolute left-8 bottom-24 h-4 w-4 rotate-12" />

            {/* Diagonal specular glass sheen on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-700 group-hover/portrait:left-[120%] group-hover/portrait:opacity-100"
            />

            {/* Floating frosted glass status chip */}
            <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/65 px-2.5 py-1 text-[10px] font-semibold text-[#1A1D46] shadow-[0_6px_16px_rgba(26,29,70,0.08)] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#C25982]" />
              <span>Design &amp; Code</span>
            </div>

            {/* Shourov Portrait */}
            <img
              src="/images/about-me.webp"
              alt="Shourov"
              loading="lazy"
              decoding="async"
              className="relative z-10 h-[255px] w-auto object-contain object-bottom mix-blend-multiply drop-shadow-[0_12px_22px_rgba(26,29,70,0.12)] transition-transform duration-500 group-hover/portrait:scale-[1.02] sm:h-[295px] lg:h-[315px]"
            />

            {/* Bottom frosted gradient blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#FFFCF9]/55 to-transparent"
            />
          </motion.div>

          {/* Elevated White Glass Bio + Services Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card-inner relative z-10 rounded-[1.6rem] p-6 sm:p-8 lg:col-span-8 lg:-ml-4"
          >
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-7">
              {/* Bio Column */}
              <div className="flex-1">
                <span className="glass-chip mb-3.5 inline-block rounded-full !bg-[#FBEAF0]/80 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#C25982]">
                  About Me
                </span>

                <h2 className="mb-3.5 text-[26px] font-extrabold leading-[1.12] tracking-tight text-[#1A1D46] sm:text-[32px]">
                  Designing experiences
                  <br />
                  that <span className="text-[#C25982]">matter.</span>
                </h2>

                <p className="mb-6 max-w-md text-[13px] leading-[1.65] text-[#5D5D73] sm:text-[13.5px]">
                  I&apos;m Shourov, a UI/UX Designer and Developer based in Dhaka, Bangladesh. I turn user needs, business goals, and complex requirements into clear interfaces, accessible prototypes, and easy-to-manage websites.
                </p>

                <button
                  type="button"
                  onClick={onKnowMore}
                  className="glass-btn-dark inline-flex w-fit items-center gap-2.5 rounded-full px-6 py-2.5 text-xs font-semibold text-[#F4F0EB] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25982]"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Capabilities Stack */}
              <div className="flex shrink-0 flex-col gap-2.5 border-t border-white/70 pt-5 lg:w-[242px] lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 xl:w-[260px]">
                {capabilities.map(({ title, subtitle, icon: Icon, serviceId }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => onServiceClick?.(serviceId)}
                    className="group flex items-center gap-3.5 rounded-2xl border border-white/75 bg-white/40 p-2 text-left shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_14px_rgba(26,29,70,0.04)] backdrop-blur-md transition-all hover:border-white hover:bg-white/70 hover:shadow-[0_8px_20px_rgba(26,29,70,0.08)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25982]/60"
                  >
                    <span className="glass-chip grid h-10 w-10 shrink-0 place-items-center rounded-full !border-white/90 !bg-[#FBEAF0]/85 text-[#C25982] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold leading-tight text-[#1A1D46]">{title}</p>
                      <p className="mt-0.5 text-[11px] text-[#777589]">{subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
