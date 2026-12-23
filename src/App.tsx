import { lazy, Suspense, useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { TopNavBar } from './components/TopNavBar';
import { Hero } from './components/Hero';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { type HomeProjectFilter, type Project, projects } from './data/projects';
import { ArrowLeft } from 'lucide-react';

const CaseStudyPage = lazy(() =>
  import('./components/CaseStudyPage').then((module) => ({ default: module.CaseStudyPage })),
);
const ServicePage = lazy(() =>
  import('./components/ServicePage').then((module) => ({ default: module.ServicePage })),
);
const ResumePage = lazy(() =>
  import('./components/ResumePage').then((module) => ({ default: module.ResumePage })),
);

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [currentView, setCurrentView] = useState<'home' | 'all-projects' | 'case-study' | 'service-page' | 'resume'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<'ux-research' | 'ui-design' | 'product-design' | null>(null);
  const [homeProjectFilter, setHomeProjectFilter] = useState<HomeProjectFilter>('all');
  const lenisRef = useRef<Lenis | null>(null);

  // Handle Browser History & Initial URL query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view') as 'home' | 'all-projects' | 'case-study' | 'service-page' | 'resume' | null;
    const idParam = params.get('id');

    if (viewParam === 'case-study' && idParam) {
      const proj = projects.find((p) => p.id === idParam);
      if (proj) {
        setCurrentView('case-study');
        setSelectedProject(proj);
        window.history.replaceState({ view: 'case-study', payload: proj }, '', window.location.href);
      }
    } else if (viewParam === 'all-projects') {
      setCurrentView('all-projects');
      window.history.replaceState({ view: 'all-projects', payload: null }, '', window.location.href);
    } else if (viewParam === 'service-page' && idParam) {
      setCurrentView('service-page');
      setSelectedService(idParam as any);
      window.history.replaceState({ view: 'service-page', payload: idParam }, '', window.location.href);
    } else if (viewParam === 'resume') {
      setCurrentView('resume');
      window.history.replaceState({ view: 'resume', payload: null }, '', window.location.href);
    } else if (!window.history.state) {
      window.history.replaceState({ view: 'home', payload: null }, '', window.location.pathname);
    }

    const handlePopState = (e: PopStateEvent) => {
      const state = e.state;
      if (state) {
        setCurrentView(state.view);
        if (state.view === 'case-study') setSelectedProject(state.payload);
        else if (state.view === 'service-page') setSelectedService(state.payload);
        else {
          setSelectedProject(null);
          setSelectedService(null);
        }
      } else {
        // Fallback to home if no state
        setCurrentView('home');
        setSelectedProject(null);
        setSelectedService(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (view: 'home' | 'all-projects' | 'case-study' | 'service-page' | 'resume', payload?: any) => {
    setCurrentView(view);
    if (view === 'case-study') setSelectedProject(payload);
    else if (view === 'service-page') setSelectedService(payload);
    else {
      setSelectedProject(null);
      setSelectedService(null);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    // Update history
    const state = { view, payload };
    let url = window.location.pathname;
    if (view !== 'home') {
      const id = payload?.id ? payload.id : (typeof payload === 'string' ? payload : '');
      url = `?view=${view}${id ? `&id=${id}` : ''}`;
    }
    window.history.pushState(state, '', url);
  };

  // Snappy smooth scroll via Lenis (lerp: 0.22 keeps wheel input responsive while smoothing steps)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({ lerp: 0.22, smoothWheel: true, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section on scroll without layout thrashing
  useEffect(() => {
    if (currentView !== 'home') return;
    const sectionIds = ['hero', 'services', 'work', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentView]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 0.85 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const pageTransitionKey = currentView === 'case-study'
    ? `${currentView}-${selectedProject?.id ?? ''}`
    : currentView === 'service-page'
      ? `${currentView}-${selectedService ?? ''}`
      : currentView;

  return (
    <div className="bg-[#F4F0EB] text-[#1A1D46] antialiased selection:bg-[#D5B0B0] selection:text-[#1A1D46] relative overflow-x-hidden min-h-screen">
      <AmbientBackdrop />

      {/* Floating Top Navigation */}
      {currentView === 'home' && (
        <TopNavBar activeSection={activeSection} onNavigate={scrollToSection} onResumeClick={() => navigateTo('resume')} />
      )}

      <div key={pageTransitionKey} className={`route-enter${currentView === 'home' ? '' : ' route-page'}`}>
        {currentView === 'home' ? (
        <>
          {/* Main Content Sections */}
          <main className="relative z-10">
            <Hero
              onExploreWork={() => scrollToSection('work')}
              activeProjectFilter={homeProjectFilter}
              onProjectFilterChange={setHomeProjectFilter}
            />

            <ProjectsShowcase 
              limit={4}
              homeCategoryFilter={homeProjectFilter}
              onViewAll={() => navigateTo('all-projects')} 
              onCaseStudy={(project) => navigateTo('case-study', project)} 
            />

            <AboutSection
              onKnowMore={() => navigateTo('resume')}
              onServiceClick={(id) => navigateTo('service-page', id)}
            />

            <ContactSection />

          </main>

          {/* Footer */}
          <Footer onNavigate={scrollToSection} />
        </>
      ) : currentView === 'case-study' && selectedProject ? (
        <main className="relative z-10 min-h-screen flex flex-col">
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <CaseStudyPage
              project={selectedProject}
              onBack={() => navigateTo('home')}
            />
            <div className="mt-auto">
              <Footer onNavigate={(id) => {
                navigateTo('home');
                setTimeout(() => scrollToSection(id), 100);
              }} />
            </div>
          </Suspense>
        </main>
      ) : currentView === 'service-page' && selectedService ? (
        <main className="relative z-10 min-h-screen flex flex-col">
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <ServicePage
              serviceId={selectedService}
              onBack={() => navigateTo('home')}
              onNavigateToService={(id) => navigateTo('service-page', id)}
            />
            <div className="mt-auto">
              <Footer onNavigate={(id) => {
                navigateTo('home');
                setTimeout(() => scrollToSection(id), 100);
              }} />
            </div>
          </Suspense>
        </main>
      ) : currentView === 'resume' ? (
        <main className="relative z-10 min-h-screen flex flex-col">
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <ResumePage
              onBack={() => navigateTo('home')}
              onViewProjects={() => navigateTo('all-projects')}
              onCaseStudy={(projectId) => {
                const proj = projects.find((p) => p.id === projectId);
                if (proj) navigateTo('case-study', proj);
                else navigateTo('all-projects');
              }}
            />
            <div className="mt-auto">
              <Footer onNavigate={(id) => {
                navigateTo('home');
                setTimeout(() => scrollToSection(id), 100);
              }} />
            </div>
          </Suspense>
        </main>
        ) : (
        <main className="relative z-10 min-h-screen flex flex-col pt-12">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 mb-[-40px] relative z-20">
            <button
              onClick={() => navigateTo('home')}
              className="glass-btn-light inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#1A1D46] transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </button>
          </div>
          
          <ProjectsShowcase 
            title="All Projects" 
            onCaseStudy={(project) => navigateTo('case-study', project)} 
          />
          
          <div className="mt-auto">
            <Footer onNavigate={(id) => {
              navigateTo('home');
              setTimeout(() => scrollToSection(id), 100);
            }} />
          </div>
        </main>
        )}
      </div>

    </div>
  );
}
