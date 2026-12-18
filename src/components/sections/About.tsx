import { ABOUT_STATS, PORTFOLIO_PROFILE } from '../../data/portfolio';

interface AboutProps {
  onRequestCV: () => void;
}

export function About({ onRequestCV }: AboutProps) {
  return (
    <section id="about" className="section-pad border-t border-[var(--border-subtle)]">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: 2x2 stats grid (first on mobile) */}
          <div className="grid grid-cols-1 gap-5 min-[481px]:grid-cols-2 lg:col-span-6">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 transition-colors hover:border-[var(--accent)] lg:p-8"
              >
                <p className="font-display text-[38px] font-bold leading-none text-[var(--accent)]">
                  {stat.value}
                </p>
                <h3 className="mb-1.5 mt-3 font-display text-[17px] font-bold text-[var(--text-primary)]">
                  {stat.label}
                </h3>
                <p className="m-0 text-sm text-[var(--text-muted)]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Right: About Me */}
          <div className="lg:col-span-6">
            <div className="sec-head !mb-5">
              <p className="eyebrow">Introduction</p>
              <h2>About Me</h2>
            </div>

            <p className="mb-4 text-[16.5px] text-[var(--text-muted)]">
              I’m{' '}
              <strong className="text-[var(--text-primary)]">
                Muhammad Huzaifa
              </strong>
              , a MERN stack developer based in Bhakkar, Pakistan. I build
              complete web applications — the interface people see, and the
              APIs and data layer underneath it.
            </p>
            <p className="mb-4 text-[16.5px] text-[var(--text-muted)]">
              My recent work includes an institutional web portal for the
              Govt. College of Technology Bhakkar and a real-estate platform
              with property search, listings, and a JWT-authenticated REST
              API. I also build in C++ — including an OOP-based console
              banking simulator — which keeps my fundamentals sharp. If you
              have a website or web app to build, I’d like to hear about it.
            </p>

            <dl className="mb-7 mt-6 grid grid-cols-1 gap-x-6 gap-y-3.5 border-t border-[var(--border-subtle)] pt-[22px] min-[481px]:grid-cols-2">
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Name
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  {PORTFOLIO_PROFILE.fullName}
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Email
                </dt>
                <dd className="ml-1.5 inline font-bold">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="text-[var(--accent)]"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Location
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  {PORTFOLIO_PROFILE.location}
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Focus
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  MERN Stack Development
                </dd>
              </div>
            </dl>

            <button type="button" onClick={onRequestCV} className="btn btn-accent">
              Request CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
