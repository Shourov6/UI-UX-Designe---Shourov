import React from 'react';
import {
  ArrowLeft,
  Briefcase,
  Clock,
  Target,
  Zap,
  Sparkles,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Lightbulb,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Palette,
  Type,
  Layers,
  CheckCircle2,
  Cpu,
  Check
} from 'lucide-react';
import { type Project, categoryLabels } from '../data/projects';

interface CaseStudyPageProps {
  project: Project;
  onBack: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ project, onBack }) => {
  const cs = project.caseStudy;

  return (
    <div className="relative z-10 min-h-screen">
      {/* Sticky Back Bar */}
      <div className="sticky top-0 z-50 border-b border-white/80 bg-[#FFFCF9]/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            onClick={onBack}
            className="glass-btn-light inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#1A1D46] transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="glass-chip rounded-full !bg-[#FBEAF0]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C25982]">
              Case Study
            </span>
            <span className="glass-chip rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3B3B5E]">
              {categoryLabels[project.category] || project.category}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {/* Hero Section */}
        <section className="glass-surface mb-16 rounded-[2rem] p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-[#B56D86]">
              <Briefcase className="h-4 w-4" />
              <span className="font-medium">{cs.role}</span>
            </div>
            <span className="text-[#D5B0B0]">•</span>
            <div className="flex items-center gap-2 text-sm text-[#B56D86]">
              <Clock className="h-4 w-4" />
              <span className="font-medium">{cs.duration}</span>
            </div>
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[#1A1D46] sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          {cs.subtitle && (
            <p className="mb-6 text-xl font-semibold text-[#B56D86]">
              {cs.subtitle}
            </p>
          )}
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-[#5D5D73]">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-8 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-[#3B3B5E]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hero Image */}
          <div className="overflow-hidden rounded-2xl border border-[#B56D86]/20 shadow-[0_0_40px_rgba(181, 109, 134,0.15)]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="sync"
            />
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cs.impactMetrics.map((metric) => (
            <div
              key={metric.label}
              className="glass-surface rounded-2xl p-6"
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#C25982]">{metric.label}</p>
              <p className="mb-2 text-3xl font-extrabold text-[#1A1D46]">{metric.value}</p>
              <p className="text-sm text-[#5D5D73]">{metric.description}</p>
            </div>
          ))}
        </section>

        {/* Executive Summary (if available) */}
        {cs.executiveSummary && (
          <section className="mb-16">
            <div className="mb-6 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <ShieldCheck className="h-5 w-5 text-[#C25982]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1A1D46]">Executive Summary</h2>
            </div>
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[#3B3B5E]">
                {cs.executiveSummary.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Problem Statement */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <Target className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">The Problem &amp; Context</h2>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-[#3B3B5E]">
              {cs.problemStatement.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Challenge Highlight */}
        <section className="mb-16">
          <div className="glass-card-inner rounded-2xl p-6 sm:p-8">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#C25982]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C25982]">Key Challenge</span>
            </div>
            <p className="text-base leading-relaxed text-[#3B3B5E]">{cs.challenge}</p>
          </div>
        </section>

        {/* Core Visual Principles & Design Philosophy (if available) */}
        {cs.corePrinciples && cs.corePrinciples.length > 0 && (
          <section className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <Layers className="h-5 w-5 text-[#C25982]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D46]">Core Visual Principles &amp; Design Philosophy</h2>
                <p className="text-sm text-[#5D5D73]">Foundational tenets governing high-density sovereign enterprise UX</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {cs.corePrinciples.map((principle) => (
                <div
                  key={principle.title}
                  className="glass-surface rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="glass-chip mb-2 inline-block rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3B3B5E]">
                    {principle.tagline}
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-[#1A1D46]">{principle.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-[#3B3B5E]">{principle.description}</p>
                  {principle.badges && (
                    <div className="flex flex-wrap gap-1.5 border-t border-white/60 pt-2">
                      {principle.badges.map((b) => (
                        <span
                          key={b}
                          className="glass-chip rounded-md px-2 py-0.5 font-mono text-[11px] text-[#5D5D73]"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Color Architecture & Tokenomics (if available) */}
        {cs.colorTokens && cs.colorTokens.length > 0 && (
          <section className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <Palette className="h-5 w-5 text-[#C25982]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D46]">Color Architecture &amp; Tokenomics</h2>
                <p className="text-sm text-[#5D5D73]">Reconciling institutional sovereign trust with electric AI intelligence</p>
              </div>
            </div>

            <div className="glass-surface overflow-hidden rounded-2xl">
              <div className="grid grid-cols-1 divide-y divide-white/40 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
                {cs.colorTokens.map((token) => (
                  <div key={token.role} className="flex flex-col justify-between border-b border-white/40 p-5 transition-colors hover:bg-white/30">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className="h-6 w-6 shrink-0 rounded-lg border border-white/80 shadow-sm"
                            style={{ backgroundColor: token.hex }}
                          />
                          <span className="text-sm font-semibold text-[#1A1D46]">{token.role}</span>
                        </div>
                        <span className="glass-chip rounded px-2 py-1 font-mono text-xs text-[#5D5D73]">
                          {token.hex}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#3B3B5E]">{token.intent}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Typography & Bilingual Information Hierarchy (if available) */}
        {(cs.typographySpecs || cs.bilingualStrategy) && (
          <section className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <Type className="h-5 w-5 text-[#C25982]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D46]">Typography &amp; Bilingual Information Hierarchy</h2>
                <p className="text-sm text-[#5D5D73]">Clean Latin glyphs paired with calibrated Shuddho Bangla ligatures</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Type Specs */}
              {cs.typographySpecs && (
                <div className="glass-surface rounded-2xl p-6">
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#C25982]">
                    Typographic Scale &amp; Telemetry
                  </h3>
                  <div className="space-y-3 font-mono text-xs">
                    {cs.typographySpecs.map((item) => (
                      <div key={item.level} className="flex flex-col justify-between gap-1 border-b border-white/50 pb-2.5 sm:flex-row sm:items-center">
                        <span className="font-semibold text-[#1A1D46]">{item.level}:</span>
                        <span className="text-[11px] text-[#5D5D73]">{item.specs}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bilingual Strategy */}
              {cs.bilingualStrategy && (
                <div className="space-y-4">
                  {cs.bilingualStrategy.map((strat) => (
                    <div key={strat.title} className="glass-surface rounded-2xl p-6">
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#1A1D46]">
                        <Sparkles className="h-4 w-4 text-[#C25982]" />
                        {strat.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#3B3B5E]">{strat.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Architectural Component Patterns (if available) */}
        {cs.architecturalPatterns && cs.architecturalPatterns.length > 0 && (
          <section className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <Cpu className="h-5 w-5 text-[#C25982]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D46]">Architectural Component Patterns</h2>
                <p className="text-sm text-[#5D5D73]">High-craft modular components replicated across all 38 platform surfaces</p>
              </div>
            </div>

            <div className="space-y-6">
              {cs.architecturalPatterns.map((pattern) => (
                <div
                  key={pattern.number}
                  className="glass-surface rounded-2xl p-6 transition-all hover:-translate-y-0.5 sm:p-8"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="glass-chip flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-[#C25982]">
                        {pattern.number}
                      </span>
                      <h3 className="text-lg font-bold text-[#1A1D46]">{pattern.title}</h3>
                    </div>
                    <span className="glass-chip rounded-full !bg-[#FBEAF0]/80 px-2.5 py-1 font-mono text-[11px] text-[#C25982]">
                      {pattern.screenRefs}
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-[#3B3B5E]">{pattern.description}</p>
                  <ul className="space-y-2 border-t border-white/50 pt-4">
                    {pattern.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#5D5D73]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C25982]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Solution */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <Lightbulb className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">The Solution &amp; System Features</h2>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <p className="mb-6 text-base leading-relaxed text-[#3B3B5E]">{cs.solutionApproach}</p>
            <div className="flex flex-wrap gap-2">
              {cs.keyFeatures.map((feature) => (
                <span
                  key={feature}
                  className="glass-chip rounded-full !bg-[#FBEAF0]/75 px-3 py-1.5 text-xs font-medium text-[#C25982]"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <section className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <BookOpen className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">Design Process &amp; Phases</h2>
          </div>
          <div className="space-y-6">
            {cs.processSteps.map((step, index) => (
              <div
                key={step.phase}
                className="glass-surface group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                  {/* Phase Number & Label */}
                  <div className="flex-shrink-0">
                    <div className="glass-btn-dark flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold text-[#F4F0EB]">
                      {index + 1}
                    </div>
                  </div>
                  {/* Content */}
                  <div className="flex-grow">
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C25982]">
                      {step.phase}
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-[#1A1D46]">{step.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-[#5D5D73]">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((d) => (
                        <span
                          key={d}
                          className="glass-chip rounded-lg px-2.5 py-1 text-[11px] font-medium text-[#3B3B5E]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* User Flow Diagram */}
        <section className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <BarChart3 className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">End-to-End User Flow</h2>
          </div>

          {/* Flow Diagram */}
          <div className="glass-surface overflow-x-auto rounded-2xl p-6 sm:p-8">
            <div className="flex min-w-max items-start gap-0">
              {cs.userFlow.map((flowStep, index) => (
                <React.Fragment key={flowStep.step}>
                  {/* Step Card */}
                  <div className="flex w-48 flex-shrink-0 flex-col items-center">
                    {/* Step Circle */}
                    <div className="relative mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#1A1D46] to-[#3B3B5E] text-lg font-bold text-[#F4F0EB]">
                        {flowStep.step}
                      </div>
                      {/* Pulse ring */}
                      <div className="absolute inset-0 animate-ping rounded-full bg-[#1A1D46]/20" style={{ animationDuration: `${2 + index * 0.3}s` }} />
                    </div>
                    {/* Label */}
                    <h4 className="mb-2 text-center text-sm font-bold text-[#1A1D46]">
                      {flowStep.label}
                    </h4>
                    {/* Description */}
                    <p className="text-center text-[11px] leading-relaxed text-[#5D5D73]">
                      {flowStep.description}
                    </p>
                  </div>

                  {/* Connector Arrow */}
                  {index < cs.userFlow.length - 1 && (
                    <div className="flex flex-shrink-0 items-center self-center pt-0 -mt-14">
                      <div className="h-[2px] w-6 bg-gradient-to-r from-[#1A1D46] to-[#B56D86]/40" />
                      <ChevronRight className="h-4 w-4 -ml-1 text-[#B56D86]" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Vertical Flow for Mobile */}
          <div className="mt-6 block sm:hidden space-y-4">
            {cs.userFlow.map((flowStep, index) => (
              <div key={`mobile-${flowStep.step}`} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1A1D46] to-[#3B3B5E] text-sm font-bold text-[#F4F0EB]">
                    {flowStep.step}
                  </div>
                  {index < cs.userFlow.length - 1 && (
                    <div className="mt-2 h-full w-[2px] bg-gradient-to-b from-[#1A1D46]/40 to-transparent" />
                  )}
                </div>
                <div className="pb-4">
                  <h4 className="mb-1 text-sm font-bold text-[#1A1D46]">{flowStep.label}</h4>
                  <p className="text-xs leading-relaxed text-[#5D5D73]">{flowStep.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Impact & Cohesion Analysis (if available) */}
        {cs.impactCohesion && cs.impactCohesion.length > 0 && (
          <section className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
                <CheckCircle2 className="h-5 w-5 text-[#C25982]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1D46]">Impact &amp; Cohesion Analysis</h2>
                <p className="text-sm text-[#5D5D73]">Measurable operational parity across the 38-screen lifecycle</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {cs.impactCohesion.map((item) => (
                <div key={item.label} className="glass-surface rounded-2xl p-6">
                  <div className="mb-2 text-2xl font-extrabold text-[#C25982]">{item.metric}</div>
                  <h4 className="mb-2 text-sm font-bold text-[#1A1D46]">{item.label}</h4>
                  <p className="text-xs leading-relaxed text-[#5D5D73]">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Outcome */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <Zap className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">Outcome &amp; Impact</h2>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <p className="text-lg font-semibold leading-relaxed text-[#C25982]">{cs.outcome}</p>
          </div>
        </section>

        {/* Lessons Learned */}
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="glass-chip flex h-10 w-10 items-center justify-center rounded-xl">
              <Lightbulb className="h-5 w-5 text-[#C25982]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1A1D46]">Lessons Learned</h2>
          </div>
          <div className="glass-surface rounded-2xl p-6 sm:p-8">
            <p className="text-base leading-relaxed text-[#3B3B5E]">{cs.lessonsLearned}</p>
          </div>
        </section>

        {/* Conclusion (if available) */}
        {cs.conclusion && (
          <section className="mb-16">
            <div className="glass-card-inner rounded-2xl p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#C25982]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#C25982]">Conclusion</span>
              </div>
              <p className="text-base leading-relaxed text-[#1A1D46]">{cs.conclusion}</p>
            </div>
          </section>
        )}

        {/* CTA Footer */}
        <section className="glass-surface rounded-3xl p-8 text-center sm:p-12">
          <h3 className="mb-3 text-2xl font-bold text-[#1A1D46]">Interested in a similar project?</h3>
          <p className="mb-6 text-sm text-[#5D5D73]">Let's discuss how I can help bring your sovereign enterprise vision to life.</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {project.link && project.link !== '#' && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="glass-btn-dark inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-[#F4F0EB] transition-all"
              >
                <span>View Live on Behance</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              onClick={onBack}
              className="glass-btn-light inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-[#1A1D46] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
