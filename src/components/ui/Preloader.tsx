import { useEffect, useRef, useState } from 'react';

/**
 * HA logo preloader shown first on load (approved test version).
 * Logo sits at the exact centre; name/role/progress hang below it.
 * Colors come from the portfolio theme variables, so dark and light
 * themes are both covered. Runs about 1 second, can be skipped with
 * a tap or key press, and has a hard cap so it can never block.
 */
const MIN_MS = 1000;
const EXIT_MS = 500;
const NAME = 'Muhammad Huzaifa';

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let frame = 0;
    const timers: number[] = [];
    const start = performance.now();

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      cancelAnimationFrame(frame);
      setProgress(1);
      setComplete(true);
      timers.push(
        window.setTimeout(() => setLeaving(true), reduced ? 120 : 320),
      );
      timers.push(
        window.setTimeout(() => setGone(true), reduced ? 260 : 320 + EXIT_MS),
      );
    };

    const tick = (now: number) => {
      const t = now - start;
      const q = Math.min(t / MIN_MS, 1);
      const eased = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      setProgress(eased);
      if (q >= 1 || t > 4000) {
        finish();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // Hard cap: never block the portfolio.
    timers.push(window.setTimeout(finish, 4500));

    const skip = () => finish();
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  if (gone) return null;

  const pct = Math.round(progress * 100);

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`pl-root${complete ? ' pl-complete' : ''}${
        leaving ? ' pl-done' : ''
      }`}
    >
      <div className="pl-grid" aria-hidden="true" />
      <div className="pl-logo" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <linearGradient id="plGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#FF3B2F" />
              <stop offset="1" stopColor="#ff7a45" />
            </linearGradient>
          </defs>
          <circle className="pl-ring" cx="100" cy="100" r="84" pathLength="1" />
          <circle
            className="pl-orbit"
            cx="100"
            cy="100"
            r="84"
            pathLength="100"
          />
          <circle
            className="pl-orbit2"
            cx="100"
            cy="100"
            r="76"
            pathLength="100"
          />
          <circle className="pl-burst" cx="100" cy="100" r="84" />
          <g className="pl-h">
            <path className="pl-h-l" d="M64 58V142" />
            <path className="pl-h-r" d="M136 58V142" />
          </g>
          <path className="pl-gap" d="M52 146L100 54L148 146" />
          <path className="pl-cross" d="M64 116H136" />
          <path className="pl-ghost" d="M52 146L100 54L148 146" />
          <path
            className="pl-red"
            pathLength="1"
            d="M52 146L100 54L148 146"
            style={{ strokeDashoffset: 1 - progress }}
          />
          <path className="pl-pulse" pathLength="1" d="M52 146L100 54L148 146" />
          <circle className="pl-dot" cx="100" cy="54" r="4.5" />
        </svg>
      </div>
      <div className="pl-info" aria-hidden="true">
        <div className="pl-name">
          {NAME.split('').map((c, i) => (
            <span
              key={i}
              className={i >= 9 ? 'pl-accent' : undefined}
              style={{ animationDelay: `${0.3 + i * 0.02}s` }}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="pl-role">
          MERN Stack <b>Developer</b>
        </div>
        <div className="pl-progress">
          <div className="pl-track">
            <div
              className="pl-bar"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <span className="pl-num">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
