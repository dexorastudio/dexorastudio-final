import { ArrowUpRight } from 'lucide-react';
import { PUBLIC_ASSETS, SHOWCASE_PROJECTS } from '../../config/publicSite';

interface ProjectsHeroProps {
  onNavigateHome: () => void;
  onStartProject: () => void;
}

export function ProjectsHero({
  onNavigateHome,
  onStartProject,
}: ProjectsHeroProps) {
  return (
    <section className="projects-hero" data-header-tone="light">
      <div className="container">
        <div className="projects-hero__top">
          <nav className="projects-hero__crumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Projects</span>
          </nav>

          <div className="projects-hero__sticker" aria-hidden="true">
            <img
              src={PUBLIC_ASSETS.markWhite}
              alt=""
              width={640}
              height={564}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span>
              {SHOWCASE_PROJECTS.length} Selected
              <br />
              Launches
            </span>
          </div>
        </div>

        <h1 className="projects-hero__title">
          Work crafted to <span>stand out.</span>
        </h1>

        <div className="projects-hero__foot">
          <p className="projects-hero__lead">
            A curated archive of websites, e-commerce stores, interactive 3D
            experiences, and service platforms built for ambitious businesses
            around the globe.
          </p>

          <div className="projects-hero__actions">
            <button
              type="button"
              className="btn btn--orange"
              onClick={onStartProject}
            >
              Start a project
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
