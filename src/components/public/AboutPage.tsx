import { ArrowUpRight, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { AGENCY_CONFIG } from '../../config/agency';
import { PUBLIC_ASSETS } from '../../config/publicSite';

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProjects: () => void;
}

const AGENCY_SERVICES = [
  'Web Design & Development',
  '3D Website Design',
  'UI/UX Design',
  'Branding & Logo Design',
  'E-commerce Development',
  'Graphic Design',
  'Social Media Marketing',
  'UGC Ads',
  'SEO',
  'Motion Graphics',
  'AI Automation',
] as const;

export function AboutPage({
  onNavigateHome,
  onNavigateProjects,
}: AboutPageProps) {
  return (
    <>
      <section className="projects-hero about-hero" data-header-tone="light">
        <div className="container">
          <div className="projects-hero__top">
            <nav className="projects-hero__crumbs" aria-label="Breadcrumb">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('top');
                }}
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About</span>
            </nav>

            <div className="projects-hero__sticker about-hero__sticker" aria-hidden="true">
              <img
                src={PUBLIC_ASSETS.markBlack}
                alt=""
                width={640}
                height={564}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <span>
                Dexora
                <br />
                Studio
              </span>
            </div>
          </div>

          <h1 className="projects-hero__title">
            About <span>DEXORA STUDIO.</span>
          </h1>

          <div className="projects-hero__foot">
            <p className="projects-hero__lead">
              A creative digital agency founded by{' '}
              <strong>{AGENCY_CONFIG.founder.name}</strong>, building custom
              websites, 3D web experiences, brand identities, storefronts, and
              AI automations for startups and international businesses.
            </p>

            <div className="projects-hero__actions">
              <a
                href="/#contact"
                className="btn btn--orange"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('contact');
                }}
              >
                Start a project
                <ArrowUpRight size={18} />
              </a>
              <a
                href="/projects"
                className="btn btn--ghost-light"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateProjects();
                }}
              >
                View projects
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-body"
        data-header-tone="dark"
        aria-labelledby="about-founder-heading"
      >
        <div className="container">
          <div className="about-grid">
            <div className="about-card about-card--founder" data-reveal>
              <p className="eyebrow">Founder</p>
              <h2 id="about-founder-heading" className="about-card__title">
                {AGENCY_CONFIG.founder.name}
              </h2>
              <p className="about-card__role">
                {AGENCY_CONFIG.founder.role}, {AGENCY_CONFIG.name}
              </p>
              <p className="about-card__text">
                {AGENCY_CONFIG.founder.name} is the founder of{' '}
                {AGENCY_CONFIG.name}. Through the studio, he collaborates with
                founders, entrepreneurs, and growing brands on expressive web
                design, interactive 3D experiences, digital product interfaces,
                and practical growth systems.
              </p>

              <div className="about-profiles" aria-label="Founder official profiles">
                <a
                  href={AGENCY_CONFIG.founder.instagramUrl}
                  target="_blank"
                  rel="me noreferrer"
                  className="about-profile-link"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>Instagram ({AGENCY_CONFIG.founder.instagramHandle})</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={AGENCY_CONFIG.founder.linkedinUrl}
                  target="_blank"
                  rel="me noreferrer"
                  className="about-profile-link"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="about-card about-card--agency" data-reveal>
              <p className="eyebrow">The Agency</p>
              <h2 className="about-card__title">{AGENCY_CONFIG.name}</h2>
              <p className="about-card__role">{AGENCY_CONFIG.location}</p>
              <p className="about-card__text">
                {AGENCY_CONFIG.name} brings creative direction, modern web
                development, 3D visuals, marketing creative, and automation
                together under one roof—helping businesses stand out online with
                clean design and dependable execution.
              </p>

              <div className="about-profiles" aria-label="Agency official contact and profiles">
                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="me noreferrer"
                  className="about-profile-link"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>Agency Instagram ({AGENCY_CONFIG.instagramHandle})</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="about-profile-link"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{AGENCY_CONFIG.email}</span>
                </a>
                <a
                  href={`tel:${AGENCY_CONFIG.whatsappRaw}`}
                  className="about-profile-link"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>{AGENCY_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="about-services" data-reveal>
            <div className="about-services__head">
              <p className="eyebrow">What We Do</p>
              <h2 className="about-services__title">Core agency services</h2>
            </div>

            <ul className="about-services__list">
              {AGENCY_SERVICES.map((service) => (
                <li key={service} className="about-services__item">
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <div className="about-services__foot">
              <a
                href="/#services"
                className="btn btn--ink"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome('services');
                }}
              >
                Explore all services
                <ArrowUpRight size={18} />
              </a>
              <a
                href="/projects"
                className="btn btn--paper"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateProjects();
                }}
              >
                View selected projects
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
