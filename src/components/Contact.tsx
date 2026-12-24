import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { SITE_INFO } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface PreparedDraft {
  name: string;
  email: string;
  message: string;
  mailtoHref: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [draft, setDraft] = useState<PreparedDraft | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Hi Abdul Qadir,\n\n${cleanMessage}\n\n—\n${cleanName}\n${cleanEmail}`
    );

    setDraft({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      mailtoHref: `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`,
    });
    setCopied(false);
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    const text = `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Contact"
            title="Have an idea? Let's build something together."
            description="I'm always interested in discussing technology, collaborating on projects and exploring new opportunities."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct channels — entire row tappable on mobile */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] divide-y divide-[var(--border)]">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex min-h-[68px] items-start gap-3.5 p-4 transition-colors hover:bg-[var(--bg-subtle)]/50 active:bg-[var(--bg-subtle)] sm:p-5"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] sm:h-8 sm:w-8">
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                    Email
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[var(--text)] break-all">
                    <span>{SITE_INFO.email}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                  </p>
                </div>
              </a>

              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[68px] items-start gap-3.5 p-4 transition-colors hover:bg-[var(--bg-subtle)]/50 active:bg-[var(--bg-subtle)] sm:p-5"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] sm:h-8 sm:w-8">
                  <LinkedInIcon size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[var(--text)] break-all">
                    <span>{SITE_INFO.linkedinDisplay}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                  </p>
                </div>
              </a>

              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[68px] items-start gap-3.5 p-4 transition-colors hover:bg-[var(--bg-subtle)]/50 active:bg-[var(--bg-subtle)] sm:p-5"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] sm:h-8 sm:w-8">
                  <GitHubIcon size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                    GitHub
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-[var(--text)] break-all">
                    <span>{SITE_INFO.githubHandle}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-4 sm:p-5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] sm:h-8 sm:w-8">
                  <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text)]">
                    {SITE_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form (transparent mailto draft workflow — no fake submission) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7">
              {draft ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Message draft ready</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-[var(--text)]">
                      Ready to send via your email app.
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Because no backend form service is connected yet, this message has not been sent automatically. Use the button below to open it in your email client or copy it to your clipboard.
                    </p>
                  </div>

                  <div className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-4 text-sm text-[var(--text-secondary)]">
                    <p className="font-mono-label text-xs text-[var(--text-muted)]">
                      From: {draft.name} &lt;{draft.email}&gt;
                    </p>
                    <p className="mt-2.5 whitespace-pre-wrap leading-relaxed text-[var(--text)]">
                      {draft.message}
                    </p>
                  </div>

                  <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={draft.mailtoHref}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[var(--text)] px-4 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-88 sm:h-10"
                    >
                      <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] active:bg-[var(--bg-subtle)] sm:h-10"
                    >
                      {copied ? (
                        <>
                          <Check size={15} strokeWidth={2} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDraft(null)}
                      className="inline-flex h-10 cursor-pointer items-center justify-center px-2 text-sm text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text)] sm:h-auto"
                    >
                      Edit message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        enterKeyHint="next"
                        className="h-12 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--text)] focus:outline-none sm:h-11 sm:text-sm"
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-[var(--error)]">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@domain.com"
                        enterKeyHint="next"
                        className="h-12 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--text)] focus:outline-none sm:h-11 sm:text-sm"
                      />
                      {errors.email ? (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-[var(--error)]">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about your project, role, or idea..."
                      enterKeyHint="send"
                      className="w-full resize-y rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-3 text-base leading-relaxed text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--text)] focus:outline-none sm:text-sm"
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-[var(--error)]">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--text)] px-5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-88 active:scale-[0.99] sm:h-11 sm:w-auto"
                    >
                      <Send size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>Prepare Email Draft</span>
                    </button>

                    <p className="text-xs leading-snug text-[var(--text-muted)] sm:max-w-[30ch] sm:text-right">
                      No backend configured yet — submitting prepares an email draft rather than sending directly.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
