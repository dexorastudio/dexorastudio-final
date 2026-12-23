import { useEffect, useRef } from 'react';
import {
  PUBLIC_ASSETS,
  STORY_PIXEL_LEFT,
  STORY_PIXEL_RIGHT,
} from '../../config/publicSite';

function StoryCursor() {
  return (
    <svg
      className="story-cursor"
      viewBox="0 0 28 32"
      aria-hidden="true"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M4 3L24 16L14.5 18L10 27L4 3Z" />
    </svg>
  );
}

const STORY_WORDS = [
  { text: 'We', style: 'plain', s: 0.04, line: 0 },
  { text: 'turn', style: 'plain', s: 0.09, line: 0 },
  { text: 'bold', style: 'plain', s: 0.14, line: 0 },
  { text: 'ideas', style: 'gradient', s: 0.2, line: 0 },
  { text: 'into', style: 'plain', s: 0.28, line: 1 },
  { text: 'digital', style: 'select', s: 0.35, line: 1 },
  { text: 'worlds', style: 'chrome', s: 0.44, line: 1 },
  { text: 'people', style: 'plain', s: 0.52, line: 2 },
  { text: 'remember.', style: 'plain', s: 0.58, line: 2 },
] as const;

export function StoryBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.setProperty('--p', '1');
      return;
    }

    let raf = 0;
    const flush = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      el.style.setProperty('--p', progress.toFixed(3));
    };

    const update = () => {
      if (!raf) raf = requestAnimationFrame(flush);
    };

    flush();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="story"
      data-header-tone="light"
      aria-label="Our approach"
    >
      <div className="story__sticky">
        <div className="story__decor" aria-hidden="true">
          <div className="story-pixel">
            {STORY_PIXEL_LEFT.map((bg, i) => (
              <i key={i} style={{ background: bg }} />
            ))}
          </div>

          <div className="story-pixels">
            {STORY_PIXEL_RIGHT.map((bg, i) => (
              <i key={i} style={{ background: bg }} />
            ))}
          </div>

          <div className="story-ticket">
            <img
              src={PUBLIC_ASSETS.markBlack}
              alt=""
              width={640}
              height={564}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span>Dexora Studio</span>
            <span>Web · 3D · AI</span>
          </div>

          <div className="story-chrome">
            <div className="mark mark--chrome">
              <span className="mark__sheen" />
            </div>
          </div>
        </div>

        <div className="story__inner">
          <div className="story__copy">
            <h1 className="story-title">
              {[0, 1, 2].map((line) => (
                <span key={line} className="story-line">
                  {STORY_WORDS.filter((w) => w.line === line).map((word) => {
                    const cls =
                      word.style === 'gradient'
                        ? 'story-word story-word--gradient'
                        : word.style === 'chrome'
                          ? 'story-word story-word--chrome'
                          : word.style === 'select'
                            ? 'story-word story-word--select'
                            : 'story-word';
                    return (
                      <span
                        key={word.text}
                        className={cls}
                        style={{ '--s': word.s } as React.CSSProperties}
                      >
                        {word.text}
                        {word.style === 'select' && (
                          <span className="selection selection--story" aria-hidden="true">
                            <span className="handle handle--tl" />
                            <span className="handle handle--tr" />
                            <span className="handle handle--bl" />
                            <span className="handle handle--br" />
                            <StoryCursor />
                          </span>
                        )}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>
            <p className="story__foot">
              Expressive design, tactile 3D motion, and full-stack craft for ambitious brands.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
