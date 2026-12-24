import { useEffect, useRef } from 'react';
import { PUBLIC_ASSETS } from '../../config/publicSite';

interface PublicHeroProps {
  onScrollDown: () => void;
}

function PointerGlyph({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 32"
      aria-hidden="true"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M4 3L24 16L14.5 18L10 27L4 3Z" />
    </svg>
  );
}

export function PublicHero({ onScrollDown }: PublicHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const lowPower =
      Boolean(nav.connection?.saveData) ||
      (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2);

    let scrollRaf = 0;
    const updateScroll = () => {
      scrollRaf = 0;
      const progress = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      hero.style.setProperty('--hp', progress.toFixed(3));
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(updateScroll);
      }
    };

    let moveRaf = 0;
    let nextX = 0;
    let nextY = 0;
    const flushMove = () => {
      moveRaf = 0;
      hero.style.setProperty('--mx', nextX.toFixed(3));
      hero.style.setProperty('--my', nextY.toFixed(3));
    };

    const onMouseMove = (e: MouseEvent) => {
      nextX = (e.clientX / window.innerWidth - 0.5) * 2;
      nextY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!moveRaf) {
        moveRaf = requestAnimationFrame(flushMove);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (finePointer && !lowPower) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (moveRaf) cancelAnimationFrame(moveRaf);
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      data-header-tone="light"
      aria-label="Dexora Studio hero showcase"
    >
      <div className="hero__stage">
        <div className="hero-piece hero-piece--pixel">
          <div className="mark mark--pixel" aria-hidden="true" />
        </div>

        <div className="hero-piece hero-piece--vector">
          <div className="vector-frame">
            <img
              src={PUBLIC_ASSETS.markWhite}
              alt="DEXORA STUDIO interlocking DS monogram symbol"
              className="vector-mark"
              width={640}
              height={564}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <div className="selection selection--hero" aria-hidden="true">
              <span className="handle handle--tl" style={{ '--i': 0 } as React.CSSProperties} />
              <span className="handle handle--t" style={{ '--i': 1 } as React.CSSProperties} />
              <span className="handle handle--tr" style={{ '--i': 2 } as React.CSSProperties} />
              <span className="handle handle--r" style={{ '--i': 3 } as React.CSSProperties} />
              <span className="handle handle--br" style={{ '--i': 4 } as React.CSSProperties} />
              <span className="handle handle--b" style={{ '--i': 5 } as React.CSSProperties} />
              <span className="handle handle--bl" style={{ '--i': 6 } as React.CSSProperties} />
              <span className="handle handle--l" style={{ '--i': 7 } as React.CSSProperties} />
            </div>
            <PointerGlyph className="vector-cursor" />
          </div>
        </div>

        <div className="hero-piece hero-piece--chrome">
          <div className="mark mark--chrome" aria-hidden="true">
            <span className="mark__sheen" />
          </div>
        </div>
      </div>

      <p className="hero__meta hero__meta--left">
        Creative Digital Agency
        <br />
        Pakistan · Worldwide
      </p>

      <a
        href="#story"
        className="hero__scroll"
        onClick={(e) => {
          e.preventDefault();
          onScrollDown();
        }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>

      <p className="hero__meta hero__meta--right">
        <span className="status-dot" aria-hidden="true" />
        Booking new projects
      </p>
    </section>
  );
}
