import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { type ServiceName } from './config/agency';
import {
  type ProjectCategory,
  type ShowcaseProject,
} from './config/publicSite';
import { SiteHeader } from './components/public/SiteHeader';
import { PublicHero } from './components/public/PublicHero';

// Code-split below-the-fold sections, /projects archive, cursor, and /admin
// so the homepage navigation and hero load first with minimal initial JavaScript.
const CustomCursor = lazy(() =>
  import('./components/public/CustomCursor').then((m) => ({
    default: m.CustomCursor,
  })),
);
const StoryBand = lazy(() =>
  import('./components/public/StoryBand').then((m) => ({
    default: m.StoryBand,
  })),
);
const MosaicBand = lazy(() =>
  import('./components/public/MosaicBand').then((m) => ({
    default: m.MosaicBand,
  })),
);
const ProjectsCallout = lazy(() =>
  import('./components/public/ProjectsCallout').then((m) => ({
    default: m.ProjectsCallout,
  })),
);
const ProjectsHero = lazy(() =>
  import('./components/public/ProjectsHero').then((m) => ({
    default: m.ProjectsHero,
  })),
);
const WorkSection = lazy(() =>
  import('./components/public/WorkSection').then((m) => ({
    default: m.WorkSection,
  })),
);
const ValuesBand = lazy(() =>
  import('./components/public/ValuesBand').then((m) => ({
    default: m.ValuesBand,
  })),
);
const ServicesBand = lazy(() =>
  import('./components/public/ServicesBand').then((m) => ({
    default: m.ServicesBand,
  })),
);
const PublicContact = lazy(() =>
  import('./components/public/PublicContact').then((m) => ({
    default: m.PublicContact,
  })),
);
const RingPatternBand = lazy(() =>
  import('./components/public/RingPatternBand').then((m) => ({
    default: m.RingPatternBand,
  })),
);
const CtaBand = lazy(() =>
  import('./components/public/CtaBand').then((m) => ({
    default: m.CtaBand,
  })),
);
const FaqBand = lazy(() =>
  import('./components/public/FaqBand').then((m) => ({
    default: m.FaqBand,
  })),
);
const PublicFooter = lazy(() =>
  import('./components/public/PublicFooter').then((m) => ({
    default: m.PublicFooter,
  })),
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({
    default: m.AdminDashboard,
  })),
);

type AppRoute = 'home' | 'projects' | 'admin' | 'admin-login';

function parseAppRoute(pathname: string): AppRoute {
  const normalized = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (normalized === '/admin/login') return 'admin-login';
  if (normalized === '/admin' || normalized.startsWith('/admin/')) return 'admin';
  if (normalized === '/projects' || normalized.startsWith('/projects/')) {
    return 'projects';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window !== 'undefined') {
      return parseAppRoute(window.location.pathname);
    }
    return 'home';
  });

  const [initialCategory, setInitialCategory] =
    useState<ProjectCategory>('All');
  const [preselectedService, setPreselectedService] = useState<
    ServiceName | ''
  >('');
  const [referenceNote, setReferenceNote] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseAppRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll-reveal observer that also picks up lazily mounted sections
  useEffect(() => {
    if (route === 'admin' || route === 'admin-login') return;

    document.documentElement.classList.add('motion-ready');
    const observed = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (observed.has(el) || el.classList.contains('is-in')) return;
        observed.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('is-in');
        } else {
          io.observe(el);
        }
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [route]);

  // Keep browser title and canonical URL synced across routes
  useEffect(() => {
    const titles: Record<AppRoute, string> = {
      home: 'DEXORA STUDIO | Creative Digital Agency — Web Design, 3D & AI Automation',
      projects: 'Projects | DEXORA STUDIO — Selected Web, 3D & E-commerce Work',
      admin: 'Admin Dashboard | DEXORA STUDIO',
      'admin-login': 'Admin Sign In | DEXORA STUDIO',
    };
    document.title = titles[route];

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href =
        route === 'projects'
          ? 'https://dexorastudio.xyz/projects'
          : 'https://dexorastudio.xyz/';
    }
  }, [route]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollWhenReady = useCallback((sectionId: string) => {
    const started = performance.now();
    const attempt = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (performance.now() - started < 2500) {
        requestAnimationFrame(attempt);
      }
    };
    requestAnimationFrame(attempt);
  }, []);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      if (route !== 'home') {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setRoute('home');
        if (sectionId && sectionId !== 'top') {
          scrollWhenReady(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
        return;
      }
      if (sectionId) {
        scrollToSection(sectionId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route, scrollToSection, scrollWhenReady],
  );

  const navigateToProjects = useCallback((category: ProjectCategory = 'All') => {
    setInitialCategory(category);
    if (window.location.pathname !== '/projects') {
      window.history.pushState({}, '', '/projects');
    }
    setRoute('projects');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToAdmin = useCallback((target: 'admin' | 'admin-login') => {
    const targetPath = target === 'admin-login' ? '/admin/login' : '/admin';
    if (window.location.pathname !== targetPath) {
      window.history.replaceState({}, '', targetPath);
    }
    setRoute(target);
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceName, noteLabel?: string) => {
      setPreselectedService(service);
      if (noteLabel && noteLabel !== service) {
        setReferenceNote(noteLabel);
      }
      navigateToHome('contact');
    },
    [navigateToHome],
  );

  const handleStartSimilar = useCallback(
    (project: ShowcaseProject, service: ServiceName) => {
      setPreselectedService(service);
      setReferenceNote(project.name);
      navigateToHome('contact');
    },
    [navigateToHome],
  );

  if (route === 'admin' || route === 'admin-login') {
    return (
      <Suspense fallback={null}>
        <AdminDashboard
          currentRoute={route}
          onRedirectAdminPath={(path) =>
            navigateToAdmin(path === '/admin/login' ? 'admin-login' : 'admin')
          }
          onBackToSite={() => navigateToHome('top')}
        />
      </Suspense>
    );
  }

  return (
    <div className="public-site">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      <SiteHeader
        currentPage={route === 'projects' ? 'projects' : 'home'}
        onNavigateHome={navigateToHome}
        onNavigateProjects={() => navigateToProjects('All')}
      />

      <main id="main-content">
        {route === 'projects' ? (
          <Suspense fallback={null}>
            <ProjectsHero
              onNavigateHome={() => navigateToHome('top')}
              onStartProject={() => navigateToHome('contact')}
            />
            <WorkSection
              mode="projects"
              initialCategory={initialCategory}
              onStartSimilar={handleStartSimilar}
              onStartProject={() => navigateToHome('contact')}
            />
            <CtaBand onStartProject={() => navigateToHome('contact')} />
          </Suspense>
        ) : (
          <>
            <PublicHero onScrollDown={() => scrollToSection('story')} />
            <Suspense fallback={null}>
              <StoryBand />
              <MosaicBand />
              <ProjectsCallout onOpenProjects={navigateToProjects} />
              <ValuesBand />
              <ServicesBand onSelectService={handleSelectService} />
              <PublicContact
                preselectedService={preselectedService}
                referenceNote={referenceNote}
              />
              <RingPatternBand />
              <CtaBand onStartProject={() => scrollToSection('contact')} />
              <FaqBand />
            </Suspense>
          </>
        )}
      </main>

      <Suspense fallback={null}>
        <PublicFooter
          onNavigateHome={navigateToHome}
          onNavigateProjects={() => navigateToProjects('All')}
        />
      </Suspense>
    </div>
  );
}

export default App;
