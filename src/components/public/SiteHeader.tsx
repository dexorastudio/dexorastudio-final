import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AGENCY_CONFIG } from '../../config/agency';
import { PUBLIC_ASSETS } from '../../config/publicSite';

interface SiteHeaderProps {
  currentPage: 'home' | 'projects' | 'about';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProjects: () => void;
  onNavigateAbout: () => void;
}

export function SiteHeader({
  currentPage,
  onNavigateHome,
  onNavigateProjects,
  onNavigateAbout,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const flushHeader = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const probeY = 48;
      const sections = document.querySelectorAll<HTMLElement>('[data-header-tone]');
      let activeTone: 'light' | 'dark' = 'light';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          activeTone = sec.dataset.headerTone === 'dark' ? 'dark' : 'light';
        }
      });
      setTone(activeTone);
    };

    const updateHeader = () => {
      if (!raf) raf = requestAnimationFrame(flushHeader);
    };

    flushHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader);
    return () => {
      window.removeEventListener('scroll', updateHeader);
      window.removeEventListener('resize', updateHeader);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [currentPage]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLink = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
      data-tone={menuOpen ? 'light' : tone}
    >
      <div className="site-header__bar">
        <a
          href="/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleLink(() => onNavigateHome('top'));
          }}
        >
          <span className="brand__mark">
            <img
              src={PUBLIC_ASSETS.markWhite}
              alt="DEXORA STUDIO logo"
              className="brand__img brand__img--light"
              width={640}
              height={564}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <img
              src={PUBLIC_ASSETS.markBlack}
              alt=""
              aria-hidden="true"
              className="brand__img brand__img--dark"
              width={640}
              height={564}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="brand__name">
            Dexora<sup>®</sup>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a
            href="/projects"
            aria-current={currentPage === 'projects' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink(onNavigateProjects);
            }}
          >
            Projects
          </a>
          <a
            href="/about"
            aria-current={currentPage === 'about' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink(onNavigateAbout);
            }}
          >
            About
          </a>
          <a
            href="/#services"
            onClick={(e) => {
              e.preventDefault();
              handleLink(() => onNavigateHome('services'));
            }}
          >
            Services
          </a>
          <a
            href="/#faq"
            onClick={(e) => {
              e.preventDefault();
              handleLink(() => onNavigateHome('faq'));
            }}
          >
            FAQ
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLink(() => onNavigateHome('contact'));
            }}
          >
            Contact
          </a>
        </nav>

        <div className="site-header__actions">
          <a
            href="/#contact"
            className={`btn site-header__cta ${
              tone === 'dark' && !menuOpen ? 'btn--ink' : 'btn--paper'
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleLink(() => onNavigateHome('contact'));
            }}
          >
            Start a project
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="site-menu">
          <nav className="site-menu__nav" aria-label="Mobile navigation">
            <a
              href="/projects"
              aria-current={currentPage === 'projects' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLink(onNavigateProjects);
              }}
            >
              <span>01</span>
              Projects
            </a>
            <a
              href="/about"
              aria-current={currentPage === 'about' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLink(onNavigateAbout);
              }}
            >
              <span>02</span>
              About
            </a>
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                handleLink(() => onNavigateHome('services'));
              }}
            >
              <span>03</span>
              Services
            </a>
            <a
              href="/#faq"
              onClick={(e) => {
                e.preventDefault();
                handleLink(() => onNavigateHome('faq'));
              }}
            >
              <span>04</span>
              FAQ
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink(() => onNavigateHome('contact'));
              }}
            >
              <span>05</span>
              Contact
            </a>
          </nav>

          <div className="site-menu__foot">
            <a
              href="/#contact"
              className="btn btn--orange"
              onClick={(e) => {
                e.preventDefault();
                handleLink(() => onNavigateHome('contact'));
              }}
            >
              Start a project
              <ArrowUpRight size={16} />
            </a>
            <a className="site-menu__mail" href={`mailto:${AGENCY_CONFIG.email}`}>
              {AGENCY_CONFIG.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
