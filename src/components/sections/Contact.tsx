import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Github, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { revealLeft, revealRight, revealViewport } from '../../lib/motionVariants';
import type { PortfolioContent } from '../../lib/content';

export interface ContactPrefill {
  projectType: string;
  message: string;
  nonce: number;
}

interface ContactProps {
  content: PortfolioContent;
  prefill?: ContactPrefill | null;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const inputClass =
  'w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none aria-[invalid=true]:border-[var(--accent)]';

export function Contact({ content, prefill = null }: ContactProps) {
  const profile = content.profile;
  const contactProjectTypes = content.contactProjectTypes;
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(contactProjectTypes[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!contactProjectTypes.includes(projectType)) {
      setProjectType(contactProjectTypes[0] ?? 'Something else');
    }
  }, [contactProjectTypes, projectType]);

  useEffect(() => {
    if (!prefill) return;
    setProjectType(prefill.projectType);
    setMessage((current) => (current.trim() ? current : prefill.message));
  }, [prefill]);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Project inquiry — ${projectType} — from ${name.trim()}`
    );
    const body = encodeURIComponent(
      [
        'Hi Huzaifa,',
        '',
        message.trim(),
        '',
        '—',
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Project type: ${projectType}`,
      ].join('\n')
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email =
        'That email address doesn’t look valid — check for an @ and a domain, e.g. you@example.com.';
    }
    if (!message.trim())
      nextErrors.message = 'Please write a few words about your project.';
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setStatus('Please fix the highlighted fields above, then press send again.');
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setSending(true);
    setSendFailed(false);
    setSubmitted(false);
    setStatus('Sending your message…');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${profile.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            projectType,
            message: message.trim(),
            _subject: `Project inquiry — ${projectType} — from ${name.trim()}`,
            _template: 'table',
            _captcha: 'false',
            _honey: honeypot,
            _replyto: email.trim(),
          }),
        }
      );

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;
      const succeeded =
        response.ok &&
        (data?.success === true || data?.success === 'true');

      if (!succeeded) {
        const activationNeeded = /activat/i.test(data?.message ?? '');
        setSendFailed(true);
        setStatus(
          activationNeeded
            ? 'The contact form still needs one-time activation by Huzaifa before messages can be delivered. Please use the email app button below for now.'
            : 'Sorry, your message could not be sent just now. Please try again, or use the email app button below.'
        );
        return;
      }

      setStatus('Message sent successfully. Huzaifa will reply soon.');
      setSubmitted(true);
    } catch {
      setSendFailed(true);
      setStatus(
        'Sorry, your message could not be sent just now. Please check your connection and try again, or use the email app button below.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleSendAnother = () => {
    setName('');
    setEmail('');
    setProjectType(contactProjectTypes[0]);
    setMessage('');
    setErrors({});
    setStatus('');
    setSubmitted(false);
    setSendFailed(false);
    setHoneypot('');
    nameRef.current?.focus();
  };

  return (
    <section
      id="contact"
      className="section-pad border-t border-[var(--border-subtle)]"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div variants={revealLeft} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="lg:col-span-5">
            <div className="sec-head !mb-4">
              <p className="eyebrow">Get In Touch</p>
              <h2>Contact Me</h2>
            </div>
            <p className="mb-7 text-[16.5px] text-[var(--text-muted)]">
              Tell me about your project or role. I read every message myself
              and reply from {profile.location} (Asia/Karachi, UTC+5).
            </p>

            <div className="mb-[18px] flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-[15px] text-[var(--text-primary)]">
                  Email
                </strong>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="mb-[18px] flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-[15px] text-[var(--text-primary)]">
                  Location
                </strong>
                <span className="text-sm text-[var(--text-muted)]">
                  {profile.location} · Remote
                </span>
              </div>
            </div>

            <div className="mt-[26px] flex flex-wrap gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                GitHub Profile
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                WhatsApp — {profile.phone}
              </a>
            </div>
          </motion.div>

          <motion.div variants={revealRight} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
            <h3 className="mb-1.5 font-display text-[21px] font-bold text-[var(--text-primary)]">
              Send a message
            </h3>
            <p className="mb-[22px] text-[14.5px] text-[var(--text-muted)]">
              Fill this in and hit send — your message is delivered directly
              to my Gmail inbox, no email app needed.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="mb-4 grid grid-cols-1 gap-3.5 min-[561px]:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-[7px] block text-[13.5px] font-bold text-[var(--text-primary)]"
                  >
                    Your name *
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className={inputClass}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mb-0 mt-1.5 text-[13px] font-semibold text-[var(--accent)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-[7px] block text-[13.5px] font-bold text-[var(--text-primary)]"
                  >
                    Your email *
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError('email');
                    }}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className={inputClass}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mb-0 mt-1.5 text-[13px] font-semibold text-[var(--accent)]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="contact-project-type"
                  className="mb-[7px] block text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  Project type
                </label>
                <select
                  id="contact-project-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className={inputClass}
                >
                  {contactProjectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="contact-message"
                  className="mb-[7px] block text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  Your message *
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError('message');
                  }}
                  placeholder="What are you building, who is it for, and what matters most? Links and rough timelines help too."
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`${inputClass} min-h-[120px] resize-y`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mb-0 mt-1.5 text-[13px] font-semibold text-[var(--accent)]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn btn-accent w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>

              <p className="mb-0 mt-3.5 text-[13px] text-[var(--text-muted)]">
                Your message goes straight to {profile.email}. I
                read every message myself and reply as soon as I can.
              </p>

              <p
                role="status"
                className="mb-0 mt-2.5 min-h-5 text-sm font-bold text-[var(--accent)]"
              >
                {status}
              </p>

              {sendFailed && (
                <a href={mailtoHref()} className="btn btn-outline mt-3 w-full">
                  Open email app instead
                </a>
              )}

              {submitted && (
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="btn btn-outline mt-3 w-full"
                >
                  Send another message
                </button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
