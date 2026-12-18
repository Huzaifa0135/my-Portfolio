import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE, SERVICES_LIST } from '../../data/portfolio';
import { fadeSlideUp } from '../../lib/motionVariants';

interface ContactProps {
  prefilledSubject?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[#FF3B2F] transition-colors';

export function Contact({ prefilledSubject = '' }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!prefilledSubject) return;
    const match = SERVICES_LIST.find((s) => s.title === prefilledSubject);
    if (match) setProjectType(match.title);
    setMessage(
      `Hi Muhammad Huzaifa, I would like to discuss a ${prefilledSubject} project.`
    );
    setSubmitted(false);
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) nextErrors.message = 'Please write a short message.';
    setErrors(nextErrors);

    if (nextErrors.name) return nameRef.current?.focus();
    if (nextErrors.email) return emailRef.current?.focus();
    if (nextErrors.message) return messageRef.current?.focus();

    const subject = encodeURIComponent(
      `${projectType} inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Project type: ${projectType}`,
        '',
        message.trim(),
      ].join('\n')
    );

    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleSendAnother = () => {
    setName('');
    setEmail('');
    setProjectType('General Inquiry');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold tracking-wide text-[#FF3B2F]">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[var(--text-primary)] sm:text-4xl">
              Let&apos;s build something dependable together
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              Have a web portal, MERN stack application, or frontend build in
              mind? Send a message and I will respond promptly.
            </p>

            <div className="mt-8 space-y-5 border-t border-[var(--border-subtle)] pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[#FF3B2F]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="mt-0.5 block break-all text-base font-semibold text-[var(--text-primary)] transition-colors hover:text-[#FF3B2F]"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[#FF3B2F]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-[var(--text-primary)]">
                    {PORTFOLIO_PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Muhammad Huzaifa on GitHub"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#FF3B2F] hover:text-[#FF3B2F]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub Profile</span>
                </a>
                <a
                  href={PORTFOLIO_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Muhammad Huzaifa on WhatsApp"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#FF3B2F] hover:text-[#FF3B2F]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2
                  className="h-12 w-12 text-[#FF3B2F]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                  Your email app should be open
                </h3>
                <p className="mt-2 max-w-md text-sm text-[var(--text-muted)] sm:text-base">
                  Your message is prepared and addressed to{' '}
                  {PORTFOLIO_PROFILE.email}. Press send in your email app to
                  deliver it.
                </p>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="mt-6 whitespace-nowrap rounded-xl bg-[#FF3B2F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e62e22] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Name
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-2 text-sm font-medium text-[#FF3B2F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Email
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={inputClass}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-2 text-sm font-medium text-[#FF3B2F]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="mb-2 block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={inputClass}
                  >
                    <option>General Inquiry</option>
                    {SERVICES_LIST.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of your project, timeline, and goals..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputClass} resize-y`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-2 text-sm font-medium text-[#FF3B2F]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <p className="text-sm text-[var(--text-muted)]">
                  Sending opens your email app with the message addressed to{' '}
                  {PORTFOLIO_PROFILE.email}.
                </p>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FF3B2F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#e62e22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)] cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
