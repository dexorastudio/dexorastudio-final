import { Sparkles, Compass } from 'lucide-react';
import { PUBLIC_ASSETS } from '../../config/publicSite';

export function ValuesBand() {
  return (
    <section
      className="values"
      data-header-tone="dark"
      aria-labelledby="values-heading"
    >
      <div className="container">
        <div className="values__inner">
          <div className="values__copy" data-reveal>
            <h2 id="values-heading" className="values__title">
              We craft brands that feel{' '}
              <span className="values__bubble">alive.</span>
            </h2>
            <p className="values__sub">
              Every project pairs distinctive art direction with clean,
              production engineering—so your website looks unforgettable and
              drives real inquiries.
            </p>
          </div>

          <div className="values__floats" aria-hidden="true">
            <div className="float float--1">
              <span className="float__avatar float__avatar--orange">
                <img
                  src={PUBLIC_ASSETS.markBlack}
                  alt=""
                  width={640}
                  height={564}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="float__pill">Custom Art Direction</span>
            </div>

            <div className="float float--2">
              <span className="float__pill float__pill--butter">
                Zero templates
              </span>
            </div>

            <div className="float float--3">
              <span className="float__pill">Mobile-first speed</span>
            </div>

            <div className="float float--4">
              <span className="float__ring">
                <Compass size={26} />
              </span>
              <span className="float__pill float__pill--blue">
                Global clients
              </span>
            </div>

            <div className="float float--5">
              <span className="float__burst">
                <Sparkles size={26} />
              </span>
            </div>

            <div className="float float--6">
              <span className="float__avatar float__avatar--blue">
                <img
                  src={PUBLIC_ASSETS.markWhite}
                  alt=""
                  width={640}
                  height={564}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="float__pill">Built to convert</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
