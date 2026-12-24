import { AGENCY_CONFIG } from '../../config/agency';
import { PUBLIC_ASSETS } from '../../config/publicSite';

interface PublicFooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProjects: () => void;
  onNavigateAbout: () => void;
}

export function PublicFooter({
  onNavigateHome,
  onNavigateProjects,
  onNavigateAbout,
}: PublicFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" data-header-tone="light">
      <div className="container">
        <div className="footer__top">
          <div className="footer__lead">
            <a
              href="/"
              className="footer__brand"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('top');
              }}
            >
              <img
                src={PUBLIC_ASSETS.markWhite}
                alt="DEXORA STUDIO logo"
                width={640}
                height={564}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <span>
                Dexora<sup>®</sup>
              </span>
            </a>

            <p className="footer__tagline">We make digital dreams real.</p>
            <p className="footer__blurb">
              A creative digital agency crafting expressive websites, 3D web
              experiences, e-commerce storefronts, brand identities, and AI
              automations for ambitious teams worldwide.
            </p>
          </div>

          <div className="footer__cols">
            <div>
              <h2>Explore</h2>
              <ul>
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('top');
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateProjects();
                    }}
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateAbout();
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('services');
                    }}
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="/#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('faq');
                    }}
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('contact');
                    }}
                  >
                    Start a project
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2>Connect</h2>
              <ul>
                <li>
                  <a href={`mailto:${AGENCY_CONFIG.email}`}>
                    {AGENCY_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a href="tel:+923111076063">
                    Phone: +92 311 1076063
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/923111076063"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp: +92 311 1076063
                  </a>
                </li>
                <li>
                  <a
                    href={AGENCY_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram {AGENCY_CONFIG.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__meta">
          <p>© {year} DEXORA STUDIO. All rights reserved.</p>
          <p>{AGENCY_CONFIG.location}</p>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">
        <span className="footer__word">DEXORA</span>
        <div className="footer__sticker">
          <img
            src={PUBLIC_ASSETS.markBlack}
            alt=""
            width={640}
            height={564}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </footer>
  );
}
