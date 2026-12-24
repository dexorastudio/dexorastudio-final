import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Paperclip, Phone, X } from 'lucide-react';
import {
  AGENCY_CONFIG,
  BUDGET_OPTIONS,
  OFFICIAL_SERVICES,
  type BudgetOption,
  type ServiceName,
} from '../../config/agency';
import { PUBLIC_ASSETS } from '../../config/publicSite';

interface PublicContactProps {
  preselectedService: ServiceName | '';
  referenceNote: string;
}

export function PublicContact({
  preselectedService,
  referenceNote,
}: PublicContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [projectType, setProjectType] = useState<ServiceName>(
    preselectedService || 'Web Design',
  );
  const [budget, setBudget] = useState<BudgetOption>('$500 – $1,000');
  const [projectDescription, setProjectDescription] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
    showFallback?: boolean;
  }>({ type: 'idle', message: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedService) {
      setProjectType(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (referenceNote) {
      setProjectDescription((prev) => {
        const prefix = `Regarding ${referenceNote} — `;
        return prev.includes(referenceNote) ? prev : `${prefix}${prev}`;
      });
    }
  }, [referenceNote]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setStatus({
        type: 'error',
        message: 'Attachment must be 5 MB or smaller.',
      });
      e.target.value = '';
      setAttachment(null);
      return;
    }
    setAttachment(file);
    setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (fullName.trim().length < 2) {
      setStatus({
        type: 'error',
        message: 'Please enter your full name (at least 2 characters).',
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }
    if (projectDescription.trim().length < 10) {
      setStatus({
        type: 'error',
        message: 'Please tell us a bit about your project (at least 10 characters).',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('email', email.trim());
      formData.append('whatsapp', whatsapp.trim());
      formData.append('companyName', companyName.trim());
      formData.append('projectType', projectType);
      formData.append('budget', budget);
      formData.append('projectDescription', projectDescription.trim());
      formData.append('website', honeypot);
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        body: formData,
      });

      const contentType = res.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? ((await res.json()) as {
            ok?: boolean;
            error?: string;
            message?: string;
            code?: string;
          })
        : null;

      if (!res.ok || !payload?.ok) {
        setStatus({
          type: 'error',
          message:
            payload?.error ||
            'Unable to send your brief right now. Please reach us directly on WhatsApp or email.',
          showFallback: res.status === 503 || res.status >= 500,
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          payload.message ||
          `Thanks, ${fullName.trim()}! Your brief has been sent to Dexora Studio. We will reply within 24 hours.`,
      });
      setFullName('');
      setEmail('');
      setWhatsapp('');
      setCompanyName('');
      setProjectDescription('');
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not connect to the submission server. You can reach us right away on WhatsApp or email.',
        showFallback: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact"
      data-header-tone="dark"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__grid">
          <div data-reveal>
            <p className="eyebrow">Start a project</p>
            <h2 id="contact-heading" className="contact__title">
              Tell us what you&apos;re building.
            </h2>
            <p className="contact__sub">
              Send a quick brief below and we&apos;ll respond within 24 hours.
              Prefer email? Write directly to{' '}
              <a href={`mailto:${AGENCY_CONFIG.email}`}>
                {AGENCY_CONFIG.email}
              </a>
              .
            </p>

            <div className="mb-7 flex flex-wrap items-center gap-3">
              <a
                href="tel:+923111076063"
                className="inline-flex items-center gap-2 rounded-full border border-[#08080a]/15 bg-[#e8e5dd] px-5 py-2.5 text-sm font-semibold text-[#08080a] transition hover:-translate-y-0.5 hover:border-[#08080a] hover:bg-[#08080a] hover:text-[#f2f0ea]"
              >
                <Phone size={15} />
                +92 311 1076063
              </a>
              <a
                href="https://wa.me/923111076063"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f4bff] px-5 py-2.5 text-sm font-semibold text-[#f2f0ea] transition hover:-translate-y-0.5 hover:bg-[#ff5a1f] hover:text-[#08080a]"
              >
                <MessageCircle size={15} />
                WhatsApp · +92 311 1076063
              </a>
            </div>

            <form className="brief" onSubmit={handleSubmit} noValidate>
              {/* Honeypot field */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: 1,
                  height: 1,
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="brief-website">Website</label>
                <input
                  id="brief-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="brief__fields">
                <label className="field">
                  <span className="field__label">
                    Your name <em>Required</em>
                  </span>
                  <input
                    className="field__input"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">
                    Email address <em>Required</em>
                  </span>
                  <input
                    className="field__input"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">
                    WhatsApp / Phone <em>Optional</em>
                  </span>
                  <input
                    className="field__input"
                    type="tel"
                    placeholder="+1 555 000 0000"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">
                    Company / Brand <em>Optional</em>
                  </span>
                  <input
                    className="field__input"
                    type="text"
                    placeholder="Acme Studio"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </label>
              </div>

              <fieldset className="brief__group">
                <legend>What do you need help with?</legend>
                <div className="chips">
                  {OFFICIAL_SERVICES.map((service) => (
                    <label key={service} className="chip">
                      <input
                        type="radio"
                        name="projectType"
                        value={service}
                        checked={projectType === service}
                        onChange={() => setProjectType(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="brief__group">
                <legend>Estimated budget</legend>
                <div className="chips">
                  {BUDGET_OPTIONS.map((option) => (
                    <label key={option} className="chip">
                      <input
                        type="radio"
                        name="budget"
                        value={option}
                        checked={budget === option}
                        onChange={() => setBudget(option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="field field--area">
                <span className="field__label">
                  Project details <em>Required</em>
                </span>
                <textarea
                  className="field__input"
                  required
                  placeholder="Share your goals, timeline, or any links that inspire the direction..."
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                />
              </label>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  id="brief-attachment"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
                  className="sr-only"
                  onChange={handleFileChange}
                />
                <label
                  htmlFor="brief-attachment"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-4 py-2 text-xs font-semibold text-[#171923] transition hover:bg-black/10 cursor-pointer"
                >
                  <Paperclip size={14} />
                  {attachment ? attachment.name : 'Attach brief or reference (optional, max 5 MB)'}
                </label>
                {attachment && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                    onClick={() => {
                      setAttachment(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                  >
                    <X size={13} /> Remove
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="btn btn--ink btn--wide"
                disabled={submitting}
              >
                {submitting ? 'Sending brief...' : 'Send project brief'}
                <ArrowUpRight size={18} />
              </button>

              <p className="brief__note">
                We keep every inquiry strictly confidential and respond via email
                or WhatsApp within one business day.
              </p>

              <div
                className={`brief__status ${
                  status.type === 'error'
                    ? 'brief__status--error'
                    : status.type === 'success'
                      ? 'brief__status--success'
                      : ''
                }`}
                role="status"
                aria-live="polite"
              >
                {status.message && (
                  <>
                    <p>{status.message}</p>
                    {status.showFallback && (
                      <p className="mt-2">
                        Message us directly on{' '}
                        <a
                          href={AGENCY_CONFIG.whatsappPrefillUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          WhatsApp ({AGENCY_CONFIG.whatsappDisplay})
                        </a>{' '}
                        or email{' '}
                        <a href={`mailto:${AGENCY_CONFIG.email}`}>
                          {AGENCY_CONFIG.email}
                        </a>
                        .
                      </p>
                    )}
                  </>
                )}
              </div>
            </form>
          </div>

          <div className="contact__art" data-reveal>
            <img
              src={PUBLIC_ASSETS.mailbox}
              alt="3D orange and blue mailbox illustration for contacting DEXORA STUDIO"
              className="contact__mailbox"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span className="contact__sticker contact__sticker--1">
              Reply in 24h
            </span>
            <span className="contact__sticker contact__sticker--2">
              Worldwide
            </span>
            <span className="contact__sticker contact__sticker--3">
              Direct studio
            </span>
            <a
              href={`mailto:${AGENCY_CONFIG.email}`}
              className="contact__tag"
            >
              {AGENCY_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
