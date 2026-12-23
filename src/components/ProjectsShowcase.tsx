import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { categoryLabels, projects, type HomeProjectFilter, type Project, type ProjectCategory } from '../data/projects';

interface ProjectsShowcaseProps {
  limit?: number;
  onViewAll?: () => void;
  onCaseStudy?: (project: Project) => void;
  title?: string;
  homeCategoryFilter?: HomeProjectFilter;
}

const showcaseNames = ['ORBIT AI', 'NOVA Bank', 'Healthcare Website', 'Healthcare App'];
const showcaseSubtitles = [
  'Sovereign Enterprise AI Workspace',
  'Mobile Banking App',
  'Healthcare Platform',
  'Mobile Healthcare App',
];

const projectFilters: Array<{ value: ProjectCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'app', label: categoryLabels.app },
  { value: 'website', label: categoryLabels.website },
  { value: 'dashboard', label: categoryLabels.dashboard },
  { value: 'landing-page', label: categoryLabels['landing-page'] },
];

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  limit,
  onViewAll,
  onCaseStudy,
  title = 'Some of my recent projects.',
  homeCategoryFilter = 'all',
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [18, -14]);
  const isFeaturedView = limit !== undefined;
  const hasHomeCategoryFilter = isFeaturedView && homeCategoryFilter !== 'all';
  const displayedProjects = limit && !hasHomeCategoryFilter ? projects.slice(0, limit) : projects;
  const filteredProjects = !isFeaturedView && activeCategory !== 'all'
    ? displayedProjects.filter((project) => project.category === activeCategory)
    : hasHomeCategoryFilter
      ? displayedProjects.filter((project) => project.category === homeCategoryFilter)
      : displayedProjects;

  return (
    <section ref={sectionRef} id="work" aria-label="Projects showcase" className="relative z-10 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C25982]">
              {isFeaturedView ? 'Featured Work' : 'Portfolio'}
            </p>
            <h2 className="max-w-md text-3xl font-extrabold leading-[1.1] tracking-tight text-[#1A1D46] sm:text-[34px]">
              {isFeaturedView ? (
                <>
                  Some of my
                  <br />
                  recent <span className="text-[#C25982]">projects.</span>
                </>
              ) : (
                <span className="text-[#C25982]">{title}</span>
              )}
            </h2>
          </div>

          {isFeaturedView && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="glass-btn-light inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[#1A1D46] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </motion.div>

        {!isFeaturedView && (
          <div className="glass-surface mb-7 inline-flex flex-wrap gap-2 rounded-2xl p-2 sm:rounded-full" role="group" aria-label="Filter projects by category">
            {projectFilters.map((filter) => {
              const isActive = activeCategory === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(filter.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                    isActive
                      ? 'glass-btn-dark text-[#F4F0EB]'
                      : 'glass-chip text-[#3B3B5E] hover:text-[#1A1D46]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        <motion.div
          style={reduceMotion ? undefined : { y: gridParallaxY }}
          className={`grid gap-4 will-change-transform ${isFeaturedView ? 'featured-project-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'projects-grid md:grid-cols-2 xl:grid-cols-3'}`}
        >
          {filteredProjects.map((project, index) => {
            const featuredIndex = projects.indexOf(project);
            const useFeaturedCopy = isFeaturedView && !hasHomeCategoryFilter;
            return (
              <motion.article
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
                role="button"
                tabIndex={0}
                onClick={() => onCaseStudy?.(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onCaseStudy?.(project);
                  }
                }}
                className="group project-glass-card cursor-pointer rounded-2xl p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25982]/70"
              >
                <div className="project-image-wrap relative aspect-[16/10] overflow-hidden rounded-xl border border-white/85 bg-[#EBDAD7]/50 shadow-[0_4px_14px_rgba(26,29,70,0.05)]">
                  <img
                    src={project.image}
                    alt={useFeaturedCopy ? showcaseNames[featuredIndex] ?? project.title : project.title}
                    className="h-full w-full object-cover transition-transform duration-[420ms] group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-white/25" />
                </div>
                <div className="relative z-[3] flex items-end justify-between gap-2 px-1.5 pb-1 pt-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[14px] font-bold text-[#1A1D46]">
                      {useFeaturedCopy ? showcaseNames[featuredIndex] ?? project.title : project.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-[#777589]">
                      {useFeaturedCopy
                        ? showcaseSubtitles[featuredIndex] ?? project.description
                        : categoryLabels[project.category]}
                    </p>
                  </div>
                  <span className="glass-chip mb-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#1A1D46]/80 transition-all duration-300 group-hover:scale-105 group-hover:text-[#C25982]">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {onViewAll && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="glass-btn-light inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-[#1A1D46] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
