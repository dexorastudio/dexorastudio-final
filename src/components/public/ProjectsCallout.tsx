import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  SHOWCASE_PROJECTS,
  type ProjectCategory,
} from '../../config/publicSite';

interface ProjectsCalloutProps {
  onOpenProjects: (category?: ProjectCategory) => void;
}

export function ProjectsCallout({ onOpenProjects }: ProjectsCalloutProps) {
  return (
    <section
      className="projects-callout"
      data-header-tone="light"
      aria-labelledby="projects-callout-heading"
    >
      <div className="container">
        <div className="projects-callout__grid" data-reveal>
          <h2 id="projects-callout-heading" className="projects-callout__title">
            Selected work built to move <span>brands forward.</span>
          </h2>

          <div className="projects-callout__side">
            <p className="projects-callout__lead">
              Websites, online storefronts, interactive 3D showcases, and service
              platforms launched for founders and growing teams worldwide.
            </p>
            <div className="projects-callout__pills" role="group" aria-label="Browse projects by category">
              {PROJECT_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? SHOWCASE_PROJECTS.length
                    : SHOWCASE_PROJECTS.filter((p) => p.category === category)
                        .length;
                return (
                  <button
                    key={category}
                    type="button"
                    className="projects-callout__pill"
                    onClick={() => onOpenProjects(category)}
                  >
                    {category}
                    <span className="projects-callout__pill-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="projects-callout__foot" data-reveal>
          <a
            href="/projects"
            className="btn btn--paper projects-callout__btn"
            onClick={(e) => {
              e.preventDefault();
              onOpenProjects('All');
            }}
          >
            View Projects
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
