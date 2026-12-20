import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import {
  Code2,
  Monitor,
  PenTool,
  Server,
  Wrench,
  Zap,
} from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../../data/portfolio';
import { EASE_SERVICES, revealUp, revealViewport } from '../../lib/motionVariants';
import type { ContactPrefill } from './Contact';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Code2> = {
  Code: Code2,
  Monitor,
  Server,
  PenTool,
  Zap,
  Wrench,
};

/**
 * Entrance exactly as the tested version: 0.85s cubic-bezier(.22,.61,.36,1),
 * delays 0/.09/.18/.27/.36/.45s, desktop left column from -64px, middle
 * rises +36px, right from +64px; below desktop odd from left, even from
 * right. Replays on re-entry (once: false), threshold 0.08, -6% bottom
 * margin, and cards are never pre-revealed below the fold.
 */
function serviceCardVariants(
  index: number,
  isDesktop: boolean,
  reducedMotion: boolean
): Variants {
  if (reducedMotion) {
    return { hidden: { opacity: 1 }, visible: { opacity: 1 } };
  }
  let hidden: { opacity: number; x?: number; y?: number };
  if (isDesktop) {
    const column = index % 3;
    hidden =
      column === 0
        ? { opacity: 0, x: -64 }
        : column === 2
          ? { opacity: 0, x: 64 }
          : { opacity: 0, y: 36 };
  } else {
    hidden = index % 2 === 0 ? { opacity: 0, x: -64 } : { opacity: 0, x: 64 };
  }
  return {
    hidden,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.85,
        ease: EASE_SERVICES,
        delay: index * 0.09,
      },
    },
  };
}

interface ServicesProps {
  onSelectServiceForContact: (prefill: ContactPrefill) => void;
}

export function Services({ onSelectServiceForContact }: ServicesProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches
  );
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeService && !dialog.open) {
      dialog.showModal();
    } else if (!activeService && dialog.open) {
      dialog.close();
    }
  }, [activeService]);

  const requestService = (service: ServiceItem) => {
    setActiveService(null);
    onSelectServiceForContact({
      projectType: service.contactType,
      message: `Hi Huzaifa, I’m interested in your ${service.title} service. `,
      nonce: Date.now(),
    });
  };

  return (
    <section
      id="services"
      className="section-pad overflow-x-clip border-t border-[var(--border-subtle)]"
    >
      <div className="wrap">
        <motion.div variants={revealUp} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="sec-head sec-head-center">
          <p className="eyebrow">Capabilities</p>
          <h2>My Services</h2>
          <p>
            Each service is scoped clearly, so you know exactly what’s included
            before we start. Open any service to see the details.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                variants={serviceCardVariants(
                  index,
                  isDesktop,
                  !!prefersReducedMotion
                )}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.08, margin: '0px 0px -6% 0px' }}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.28)]"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[var(--accent)] group-hover:text-white">
                  <IconComponent className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-display text-[19px] font-bold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mb-[18px] text-[15px] text-[var(--text-muted)]">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 bg-transparent p-0 text-[15px] font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] hover:underline"
                >
                  Learn More →
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="portfolio-dialog"
        aria-labelledby="service-dialog-title"
        onClose={() => setActiveService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveService(null);
        }}
      >
        {activeService && (
          <div className="relative p-7">
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="dialog-close"
            >
              ✕
            </button>
            <h3
              id="service-dialog-title"
              className="mb-1 pr-11 font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              {activeService.title}
            </h3>
            <p className="mt-1.5 text-[15.5px] text-[var(--text-muted)]">
              {activeService.description}
            </p>
            <h4 className="mb-2 mt-5 text-[13px] font-bold uppercase tracking-[0.07em] text-[var(--accent)]">
              What’s included
            </h4>
            <ul className="my-1.5 grid list-none gap-2 p-0">
              {activeService.included.map((item) => (
                <li
                  key={item}
                  className="relative pl-[26px] text-[15px] text-[var(--text-primary)] before:absolute before:left-0 before:font-extrabold before:text-[var(--accent)] before:content-['✓']"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => requestService(activeService)}
                className="btn btn-accent"
              >
                Request this service
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
