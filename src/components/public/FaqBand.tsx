import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AGENCY_CONFIG } from '../../config/agency';
import { FAQ_ITEMS } from '../../config/publicSite';

export function FaqBand() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="faq"
      data-header-tone="light"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq__grid">
          <div className="faq__intro" data-reveal>
            <p className="eyebrow eyebrow--light">FAQ</p>
            <h2 id="faq-heading">
              Common
              <br />
              questions.
            </h2>
            <p>
              Still curious about scope or timeline? Email us at{' '}
              <a href={`mailto:${AGENCY_CONFIG.email}`}>
                {AGENCY_CONFIG.email}
              </a>
              .
            </p>
          </div>

          <div data-reveal>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`faq__item ${isOpen ? 'is-open' : ''}`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="faq__icon" aria-hidden="true">
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${idx}`}
                    className="faq__panel"
                    role="region"
                  >
                    <div className="faq__answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
