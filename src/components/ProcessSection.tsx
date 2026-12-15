import React, { useRef, useState } from 'react';
import { GitBranch, Clock, Sparkles } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { TiltCard } from './TiltCard';

interface ProcessStep {
  step: string;
  number: string;
  title: string;
  description: string;
  pill: string;
  artifacts: string[];
}

const processSteps: ProcessStep[] = [
  {
    step: '01',
    number: '01',
    title: 'Discovery & User Needs',
    description: 'Understand the audience, brand, goals, and pain points before shaping the experience.',
    pill: 'Brief & Scope',
    artifacts: ['Project Brief', 'User Needs', 'Experience Goals']
  },
  {
    step: '02',
    number: '02',
    title: 'Flows & Wireframes',
    description: 'Map the important journeys and explore low-fidelity layouts before moving into visual design.',
    pill: 'Lo-Fi Layouts',
    artifacts: ['User Flows', 'Information Architecture', 'Wireframes']
  },
  {
    step: '03',
    number: '03',
    title: 'High-Fidelity UI',
    description: 'Shape the visual language, responsive layouts, interaction states, and polished prototype.',
    pill: 'Hi-Fi System',
    artifacts: ['UI Screens', 'Responsive States', 'Interactive Prototype']
  },
  {
    step: '04',
    number: '04',
    title: 'Refine & Launch',
    description: 'Review the details together, refine the final experience, and prepare a clear handoff for launch.',
    pill: 'Dev Specs',
    artifacts: ['Design Review', 'Content Polish', 'Launch Checklist']
  }
];

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 45%'] });
  const timelineProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="process" aria-label="Design Process" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <motion.img 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            src="/images/anime/process.jpg" 
            alt="Process Strategy Ninja" 
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-6 border-2 border-[#B56D86]/40 object-cover shadow-[0_0_25px_rgba(181, 109, 134,0.25)]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBDAD7]/60 border border-[#B56D86]/40 text-[#3B3B5E] text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <GitBranch className="w-3.5 h-3.5 text-[#D5B0B0]" />
            <span>Design Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1D46] tracking-tight mb-4"
          >
            From first idea to polished experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-[#3B3B5E]"
          >
            A practical, collaborative process for turning real user needs into clear UI/UX and CMS experiences.
          </motion.p>
        </div>

        {/* Process Step Timeline Grid */}
        <div ref={timelineRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector glowing beam for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-[2px] -translate-y-8 bg-[#1A1D46]/10 pointer-events-none z-0" />
          <motion.div
            className="hidden lg:block absolute top-1/2 left-8 right-8 h-[2px] -translate-y-8 origin-left bg-gradient-to-r from-[#1A1D46] via-[#3B3B5E] to-[#bf2076] shadow-[0_0_12px_rgba(213, 176, 176,0.7)] pointer-events-none z-0"
            style={{ scaleX: timelineProgress }}
          />

          {processSteps.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                onMouseEnter={() => setActiveStep(index)}
              >
                <TiltCard
                  maxTilt={8}
                  className={`p-6 sm:p-7 rounded-3xl bg-[#F4F0EB]/85 backdrop-blur-xl border transition-all duration-300 h-full flex flex-col justify-between relative z-10 cursor-pointer ${
                    isSelected
                      ? 'border-[#3B3B5E] shadow-[0_15px_35px_-10px_rgba(181, 109, 134,0.4)]'
                      : 'border-[#D5B0B0]/40 hover:border-[#B56D86]/50'
                  }`}
                >
                  <div>
                    {/* Step Number Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-bold text-base transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-tr from-[#1A1D46] to-[#3B3B5E] text-[#F4F0EB]'
                            : 'bg-[#1A1D46]/5 border border-[#1A1D46]/10 text-[#3B3B5E]'
                        }`}
                      >
                        {step.step}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#1A1D46] mb-2">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#3B3B5E] leading-relaxed mb-6 font-normal">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1A1D46]/10">
                    <div className="text-[11px] font-semibold text-[#777589] uppercase tracking-wider mb-2">
                      Key Artifacts:
                    </div>
                    <ul className="space-y-1.5">
                      {step.artifacts.map((art) => (
                        <li key={art} className="text-xs text-[#3B3B5E] flex items-center gap-2 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3B3B5E]" />
                          <span>{art}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
