import React from 'react';
import { ArrowLeft, Rocket, Briefcase, Cpu, Code2, PenTool, Workflow, Target, FileCheck2, Lightbulb, Users, CheckCircle2, ChevronRight, Layers, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDesignPageProps {
  onBack: () => void;
  onExploreUXResearch?: () => void;
  onExploreUIDesign?: () => void;
}

export const ProductDesignPage: React.FC<ProductDesignPageProps> = ({ onBack, onExploreUXResearch, onExploreUIDesign }) => {
  return (
    <div className="relative z-10 min-h-screen pb-24 text-[#1A1D46]">
      {/* Sticky Back Bar */}
      <div className="sticky top-0 z-50 border-b border-white/80 bg-[#FFFCF9]/55 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            onClick={onBack}
            className="glass-btn-light inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#1A1D46] transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="glass-chip rounded-full !bg-[#FBEAF0]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C25982]">
              Service Details
            </span>
            <span className="glass-chip hidden sm:inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3B3B5E]">
              Product Design
            </span>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        
        {/* SECTION 01 — Hero / Introduction */}
        <section className="glass-surface mb-24 flex flex-col items-center overflow-hidden rounded-[2rem] px-5 py-10 text-center sm:px-8 sm:py-14">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-chip mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl !bg-[#FBEAF0]/85"
          >
            <Rocket className="h-8 w-8 text-[#C25982]" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 text-4xl font-extrabold tracking-tight text-[#1A1D46] sm:text-6xl md:text-7xl"
          >
            Product Design
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-3xl text-xl font-medium leading-relaxed text-[#B56D86] sm:text-2xl"
          >
            End-to-end strategic design linking business goals, technical constraints, and user needs.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-16 w-full overflow-hidden rounded-3xl border border-[#1A1D46]/10 shadow-[0_0_50px_rgba(181, 109, 134,0.15)] relative aspect-[21/9]"
          >
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" 
              alt="Product Design Strategy" 
              className="h-full w-full object-cover"
              fetchPriority="high"
              decoding="sync"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F4F0EB] via-transparent to-transparent opacity-80" />
            <div className="glass-surface glass-caption absolute bottom-5 left-5 max-w-xl rounded-2xl p-4 text-left sm:bottom-7 sm:left-7 sm:p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#B56D86] mb-2">The Big Picture</p>
              <p className="text-lg text-[#1A1D46]">Bringing a digital product to life from ambiguity to launch.</p>
            </div>
          </motion.div>
        </section>

        {/* SECTION 02 — The Intersection */}
        <section className="mb-32">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-[#1A1D46] sm:text-4xl">The Product Intersection</h2>
            <p className="mx-auto max-w-3xl text-lg text-[#3B3B5E] leading-relaxed">
              Unlike traditional design roles that focus on a single piece of the puzzle, Product Design looks at the entire lifecycle. It requires operating at the critical intersection of three domains.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass-surface rounded-2xl p-8 text-center transition-all hover:-translate-y-0.5">
              <div className="glass-chip mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-[#3B3B5E]">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#1A1D46]">Desirability</h3>
              <p className="text-sm text-[#5D5D73]">What do users actually want and need? (UX Research & Empathy)</p>
            </div>
            <div className="glass-surface rounded-2xl p-8 text-center transition-all hover:-translate-y-0.5">
              <div className="glass-chip mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full !bg-[#FBEAF0]/80 text-[#C25982]">
                <Briefcase className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#1A1D46]">Viability</h3>
              <p className="text-sm text-[#5D5D73]">Does this solve a core business problem and drive revenue? (Strategy)</p>
            </div>
            <div className="glass-surface rounded-2xl p-8 text-center transition-all hover:-translate-y-0.5">
              <div className="glass-chip mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-[#1A1D46]">
                <Cpu className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#1A1D46]">Feasibility</h3>
              <p className="text-sm text-[#5D5D73]">Can engineering realistically build and scale this? (Technical Specs)</p>
            </div>
          </div>
        </section>

        {/* SECTION 03 — The Holistic Process */}
        <section className="mb-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-[#1A1D46] sm:text-4xl">The End-to-End Process</h2>
              <p className="mb-6 text-lg leading-relaxed text-[#3B3B5E]">
                A successful product is never designed in a silo. My process integrates continuous feedback loops with stakeholders, engineering teams, and end-users to ensure we are building the right thing, the right way.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B56D86]/20 text-[#B56D86] font-bold">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A1D46]">Strategy & MVP Scoping</h4>
                    <p className="text-sm text-[#5D5D73] leading-relaxed">Aligning on KPIs, defining the core value proposition, and ruthlessly trimming features to launch a lean Minimum Viable Product.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1A1D46]/20 text-[#B56D86] font-bold">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A1D46]">Research & Discovery</h4>
                    <p className="text-sm text-[#5D5D73] leading-relaxed">Validating assumptions through user interviews and market analysis before writing any code.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D5B0B0]/20 text-[#D5B0B0] font-bold">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A1D46]">UI/UX Execution</h4>
                    <p className="text-sm text-[#5D5D73] leading-relaxed">Mapping user journeys, building wireframes, creating design systems, and polishing the final interface.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B56D86]/20 text-[#B56D86] font-bold">4</div>
                  <div>
                    <h4 className="text-lg font-bold text-[#1A1D46]">Handoff & Iteration</h4>
                    <p className="text-sm text-[#5D5D73] leading-relaxed">Working side-by-side with developers, conducting Design QA, and tracking post-launch analytics.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-surface relative overflow-hidden rounded-3xl p-8">
              <div className="absolute top-0 right-0 p-8 opacity-10"><Workflow className="w-48 h-48 text-[#1A1D46]" /></div>
              <h3 className="mb-6 text-xl font-bold text-[#1A1D46] relative z-10">From Idea to Reality</h3>
              <div className="space-y-4 relative z-10">
                <div className="glass-card-inner flex items-center gap-4 rounded-xl p-4">
                  <Lightbulb className="h-6 w-6 text-[#C25982]" />
                  <div className="flex-1">
                    <div className="h-2 w-1/3 bg-[#1A1D46]/20 rounded mb-2"></div>
                    <div className="h-2 w-2/3 bg-[#1A1D46]/10 rounded"></div>
                  </div>
                </div>
                <div className="flex justify-center"><div className="h-6 w-px bg-[#1A1D46]/20"></div></div>
                <div className="glass-card-inner flex items-center gap-4 rounded-xl p-4">
                  <PenTool className="h-6 w-6 text-[#3B3B5E]" />
                  <div className="flex-1">
                    <div className="h-2 w-1/2 bg-[#1A1D46]/20 rounded mb-2"></div>
                    <div className="h-2 w-3/4 bg-[#1A1D46]/10 rounded"></div>
                  </div>
                </div>
                <div className="flex justify-center"><div className="h-6 w-px bg-[#1A1D46]/20"></div></div>
                <div className="glass-card-inner flex items-center gap-4 rounded-xl p-4">
                  <Code2 className="h-6 w-6 text-[#C25982]" />
                  <div className="flex-1">
                    <div className="h-2 w-1/4 bg-[#1A1D46]/20 rounded mb-2"></div>
                    <div className="h-2 w-1/2 bg-[#1A1D46]/10 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 — Product Deliverables */}
        <section className="mb-32">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-[#1A1D46] sm:text-4xl">Key Artifacts & Deliverables</h2>
            <p className="mx-auto max-w-2xl text-lg text-[#3B3B5E]">
              Product Design spans the entire lifecycle, producing strategic and tactical assets.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, title: 'Product Roadmaps', desc: 'Strategic feature prioritization and MVP scoping.' },
              { icon: Layers, title: 'User Stories', desc: 'Translating needs into actionable development tasks.' },
              { icon: Workflow, title: 'Process Flows', desc: 'Mapping complex system architecture and logic.' },
              { icon: FileCheck2, title: 'Design Specs', desc: 'Comprehensive handoff documentation for QA.' }
            ].map((item, i) => (
              <div key={i} className="glass-surface flex flex-col items-start rounded-2xl p-6 transition-all hover:-translate-y-0.5">
                <item.icon className="mb-4 h-6 w-6 text-[#C25982]" />
                <h3 className="mb-2 font-bold text-[#1A1D46]">{item.title}</h3>
                <p className="text-xs text-[#5D5D73] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 05 — Why Product Design Matters */}
        <section className="mb-32">
          <div className="glass-surface rounded-3xl p-8 text-center sm:p-12 lg:p-16">
            <h2 className="mb-8 text-3xl font-bold text-[#1A1D46] sm:text-4xl">The Business Value</h2>
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <div className="glass-chip mb-4 flex h-14 w-14 items-center justify-center rounded-full">
                  <Rocket className="h-6 w-6 text-[#C25982]" />
                </div>
                <h3 className="mb-2 font-bold text-[#1A1D46]">Speed to Market</h3>
                <p className="text-sm text-[#5D5D73] leading-relaxed">Reduces development waste by aligning cross-functional teams early and validating through prototypes.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="glass-chip mb-4 flex h-14 w-14 items-center justify-center rounded-full">
                  <CheckCircle2 className="h-6 w-6 text-[#C25982]" />
                </div>
                <h3 className="mb-2 font-bold text-[#1A1D46]">De-risks Development</h3>
                <p className="text-sm text-[#5D5D73] leading-relaxed">Ensures we are building the right thing before writing a single expensive line of code.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="glass-chip mb-4 flex h-14 w-14 items-center justify-center rounded-full">
                  <Briefcase className="h-6 w-6 text-[#C25982]" />
                </div>
                <h3 className="mb-2 font-bold text-[#1A1D46]">Drives Metrics</h3>
                <p className="text-sm text-[#5D5D73] leading-relaxed">Directly connects interface improvements to key business KPIs like retention and conversion.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION - My Thoughts */}
        <section className="mb-32">
          <div className="glass-surface relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <div className="absolute top-0 right-0 h-full w-2/3 sm:w-1/2 opacity-20 sm:opacity-30 pointer-events-none [mask-image:linear-gradient(to_left,black,transparent)]">
              <img src="/images/product_design_anime.jpg" alt="Product Design Anime Character" className="h-full w-full object-cover object-center" />
            </div>
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B56D86]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B56D86]" />
                Personal Note
              </div>
              <h2 className="mb-6 text-3xl font-bold text-[#1A1D46]">My Thoughts on Product Design</h2>
              <div className="max-w-3xl relative mt-8">
                <span className="absolute -left-4 -top-8 text-8xl text-[#B56D86]/50 font-serif leading-none" aria-hidden="true">&ldquo;</span>
                <div className="space-y-6 text-xl leading-relaxed text-[#1A1D46] italic relative z-10 pl-6 sm:pl-10 border-l-2 border-[#B56D86]/30">
                  <p>
                    Product design is ultimately about trade-offs. It's the art of balancing what users desperately want with what the business needs to survive, and what engineering can realistically build by next quarter.
                  </p>
                  <p>
                    I've learned that the best product designers aren't just pixel-pushers; they are facilitators. We translate complex business requirements into human-centered experiences. A great product isn't one that has every feature imaginable—it's one that solves a specific problem so elegantly that users can't imagine going back to the old way of doing things.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06 — CTA */}
        <section className="text-center pb-12">
          <h2 className="mb-6 text-3xl font-bold text-[#1A1D46]">See the process in action</h2>
          <p className="mb-8 text-lg text-[#3B3B5E]">
            Product design is built upon strong foundations of research and interface design.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {onExploreUXResearch && (
              <button 
                onClick={onExploreUXResearch}
                className="glass-btn-dark inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-[#F4F0EB] transition-all cursor-pointer"
              >
                Explore UX Research <ChevronRight className="h-4 w-4" />
              </button>
            )}
            {onExploreUIDesign && (
              <button 
                onClick={onExploreUIDesign}
                className="glass-btn-light inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-[#1A1D46] transition-all cursor-pointer"
              >
                Explore UI Design <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

      </article>
    </div>
  );
};
