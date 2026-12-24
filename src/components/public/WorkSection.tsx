import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { type ServiceName } from '../../config/agency';
import {
  PROJECT_CATEGORIES,
  PUBLIC_ASSETS,
  SHOWCASE_PROJECTS,
  type ProjectCategory,
  type ShowcaseProject,
} from '../../config/publicSite';

interface WorkSectionProps {
  mode: 'home' | 'projects';
  initialCategory?: ProjectCategory;
  onOpenProjects?: (category?: ProjectCategory) => void;
  onStartSimilar: (project: ShowcaseProject, service: ServiceName) => void;
  onStartProject?: () => void;
}

export function WorkSection({
  mode,
  initialCategory = 'All',
  onOpenProjects,
  onStartSimilar,
  onStartProject,
}: WorkSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>(initialCategory);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const baseProjects =
    mode === 'home'
      ? SHOWCASE_PROJECTS.filter((p) => p.featured)
      : SHOWCASE_PROJECTS;

  const filteredProjects =
    activeCategory === 'All'
      ? baseProjects
      : SHOWCASE_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="work"
      className="work"
      data-header-tone="dark"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="work__head" data-reveal>
          <h2 id="work-heading" className="work__title">
            {mode === 'home' ? (
              <>
                Featured <span>projects.</span>
              </>
            ) : (
              <>
                All <span>work.</span>
              </>
            )}
          </h2>
          <p className="work__lead">
            Real launches spanning 3D web experiences, high-converting
            storefronts, healthcare, legal, engineering, and boutique commerce.
          </p>
        </div>

        <div className="work-filters" role="group" aria-label="Filter projects">
          <div className="work-filters__group">
            {PROJECT_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? mode === 'home'
                    ? baseProjects.length
                    : SHOWCASE_PROJECTS.length
                  : SHOWCASE_PROJECTS.filter((p) => p.category === category)
                      .length;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`work-filter ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  <span className="work-filter__count">{count}</span>
                </button>
              );
            })}
          </div>
          <span className="work-filters__status">
            {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div>
          {filteredProjects.map((project, idx) => (
            <article
              key={`${activeCategory}-${project.id}`}
              className="work-card work-card--enter"
              style={
                {
                  '--enter-delay': `${Math.min(idx * 65, 320)}ms`,
                } as React.CSSProperties
              }
            >
              <div
                className="work-visual"
                style={{ '--tone': project.tone } as React.CSSProperties}
                data-cursor="view"
                onClick={() => onStartSimilar(project, project.serviceMatch)}
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.kicker} ${project.category.toLowerCase()} preview designed by DEXORA STUDIO`}
                  width={1152}
                  height={792}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  referrerPolicy="no-referrer"
                />
                <span className="work-tag">{project.category}</span>
                <button
                  type="button"
                  className="work-visual__go"
                  aria-label={`Start a project similar to ${project.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartSimilar(project, project.serviceMatch);
                  }}
                >
                  <ArrowUpRight size={22} />
                </button>
              </div>

              <div>
                <p className="work-kicker">{project.kicker}</p>
                <h3 className="work-name">{project.name}</h3>
                <p className="work-desc">{project.description}</p>
                <p className="work-tags">
                  {project.tags.join(' · ')}
                </p>
                <div className="work-actions">
                  <button
                    type="button"
                    className="work-link"
                    onClick={() =>
                      onStartSimilar(project, project.serviceMatch)
                    }
                  >
                    Build something similar
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="wall-cta" data-reveal>
          <div className="wall-cta__sticker" aria-hidden="true">
            <img
              src={PUBLIC_ASSETS.markWhite}
              alt=""
              width={640}
              height={564}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span>
              10 live
              <br />
              case studies
            </span>
          </div>
          <h2>
            {mode === 'home' ? (
              <>
                Want to see the full
                <br />
                studio archive?
              </>
            ) : (
              <>
                Have a brief worth
                <br />
                building together?
              </>
            )}
          </h2>
          {mode === 'home' && onOpenProjects ? (
            <button
              type="button"
              className="btn btn--ink"
              onClick={() => onOpenProjects('All')}
            >
              View all {SHOWCASE_PROJECTS.length} projects
              <ArrowUpRight size={18} />
            </button>
          ) : (
            <a
              href="/#contact"
              className="btn btn--ink"
              onClick={(e) => {
                if (onStartProject) {
                  e.preventDefault();
                  onStartProject();
                }
              }}
            >
              Start your project
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
