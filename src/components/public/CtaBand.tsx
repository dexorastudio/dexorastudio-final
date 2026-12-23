import { ArrowUpRight } from 'lucide-react';

interface CtaBandProps {
  onStartProject: () => void;
}

function CursorArrow() {
  return (
    <svg
      width="22"
      height="26"
      viewBox="0 0 28 32"
      aria-hidden="true"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M4 3L24 16L14.5 18L10 27L4 3Z" />
    </svg>
  );
}

export function CtaBand({ onStartProject }: CtaBandProps) {
  return (
    <section
      className="cta"
      data-header-tone="light"
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <div className="cta__inner" data-reveal>
          <div className="cta__cursor cta__cursor--dexora" aria-hidden="true">
            <CursorArrow />
            <span>Dexora</span>
          </div>

          <div className="cta__cursor cta__cursor--you" aria-hidden="true">
            <CursorArrow />
            <span>You</span>
          </div>

          <h2 id="cta-heading" className="cta__title">
            <span className="cta__line">Let&apos;s build</span>
            <span className="cta__line cta__line--brand">
              <span className="grad-text">something bold</span>
              <span className="cta__dot">.</span>
            </span>
          </h2>

          <p className="cta__status">
            <span className="status-dot" aria-hidden="true" />
            Accepting new client projects for this quarter
          </p>

          <button
            type="button"
            className="btn btn--orange cta__btn"
            onClick={onStartProject}
          >
            Start a project
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
