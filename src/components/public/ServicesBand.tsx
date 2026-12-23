import {
  ArrowUpRight,
  Box,
  Camera,
  Clapperboard,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  Share2,
  Sparkles,
  Video,
  Wand2,
} from 'lucide-react';
import { type ServiceName } from '../../config/agency';
import {
  EXPANDED_SERVICES,
  MARQUEE_SERVICES,
  SERVICE_PILLARS,
} from '../../config/publicSite';

interface ServicesBandProps {
  onSelectService: (service: ServiceName, noteLabel?: string) => void;
}

const PILLAR_ICONS = {
  design: Layers,
  web: Globe,
  motion: Box,
  growth: Sparkles,
} as const;

const EXPANDED_ICONS = {
  megaphone: Megaphone,
  share: Share2,
  box: Box,
  clapper: Clapperboard,
  video: Video,
  wand: Wand2,
  camera: Camera,
  cpu: Cpu,
} as const;

export function ServicesBand({ onSelectService }: ServicesBandProps) {
  return (
    <section
      id="services"
      className="services"
      data-header-tone="dark"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <p className="eyebrow">Capabilities</p>
        <h2 id="services-heading" className="services__title" data-reveal>
          Everything your brand needs under one roof.
        </h2>

        <div className="services__grid">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.key];
            return (
              <div
                key={pillar.key}
                className="pillar"
                data-reveal
                style={
                  { '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties
                }
                role="button"
                tabIndex={0}
                onClick={() => onSelectService(pillar.serviceMatch)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectService(pillar.serviceMatch);
                  }
                }}
              >
                <div className={`pillar__icon pillar__icon--${pillar.tone}`}>
                  <Icon size={24} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
                <ul>
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="services__subhead" data-reveal>
          <p className="eyebrow">Growth, 3D &amp; Creative Production</p>
          <h3>Specialized services built to scale attention and revenue.</h3>
        </div>

        <div className="services__expanded">
          {EXPANDED_SERVICES.map((service, idx) => {
            const Icon = EXPANDED_ICONS[service.icon];
            return (
              <button
                key={service.key}
                type="button"
                className="service-card"
                data-reveal
                style={
                  {
                    '--reveal-delay': `${Math.min(idx * 45, 280)}ms`,
                  } as React.CSSProperties
                }
                onClick={() =>
                  onSelectService(service.serviceMatch, service.title)
                }
              >
                <div className="service-card__top">
                  <span
                    className={`service-card__icon pillar__icon--${service.tone}`}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>
                  <span className="service-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </button>
            );
          })}
        </div>

        <div className="marquee" aria-label="Services marquee">
          <div className="marquee__track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-center"
                aria-hidden={dupIdx === 1}
              >
                {MARQUEE_SERVICES.map((item, i) => (
                  <button
                    key={`${dupIdx}-${item.label}-${i}`}
                    type="button"
                    className={`marquee__item marquee__item--${item.tone}`}
                    onClick={() =>
                      onSelectService(item.serviceMatch, item.label)
                    }
                  >
                    <span className="marquee__icon" aria-hidden="true">
                      <Sparkles size={16} />
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
