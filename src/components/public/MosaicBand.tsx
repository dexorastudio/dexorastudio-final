import { useEffect, useRef } from 'react';
import { MOSAIC_COLORS, PUBLIC_ASSETS } from '../../config/publicSite';

export function MosaicBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const tiles = el.querySelectorAll('.mosaic__tile');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tiles.forEach((tile) => tile.classList.add('is-in'));
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mosaic"
      data-header-tone="light"
      aria-hidden="true"
    >
      <div className="mosaic__grid">
        {MOSAIC_COLORS.map((color, idx) => {
          const isShine = idx % 11 === 2 || idx % 17 === 5;
          const delayMs = ((idx * 37) % 420) + 40;
          const shineDelay = `${((idx % 7) * 0.65).toFixed(2)}s`;
          return (
            <div
              key={idx}
              className={`mosaic__tile ${isShine ? 'mosaic__tile--shine' : ''}`}
              style={
                {
                  backgroundColor: color,
                  '--reveal-delay': `${delayMs}ms`,
                  '--shine-delay': shineDelay,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      <div className="mosaic__badge">
        <svg className="mosaic__badge-ring" viewBox="0 0 180 180">
          <defs>
            <path
              id="mosaicBadgePath"
              d="M 90,90 m -68,0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
            />
          </defs>
          <text>
            <textPath href="#mosaicBadgePath" startOffset="0%">
              DEXORA STUDIO · DESIGN · CODE · 3D · AI ·
            </textPath>
          </text>
        </svg>
        <img
          src={PUBLIC_ASSETS.markWhite}
          alt=""
          width={640}
          height={564}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
}
