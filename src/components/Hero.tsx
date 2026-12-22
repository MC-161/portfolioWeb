import { useEffect, useRef } from 'react';
import { PROFILE } from '../data';
import { trackCv } from '../track';
import { Icon } from './Icon';
import Terminal from './Terminal';

// Career so far, oldest first. Months only where the CV gives them.
const TIMELINE: { year: string; events: { label: string; tone: string }[] }[] = [
  { year: '2024', events: [{ label: 'DotPlot accelerator, 1st of 7 teams', tone: 'sky' }] },
  { year: '2025', events: [
    { label: 'Software engineer intern, American Express', tone: 'blue' },
    { label: 'Started Risk Watch, final-year project', tone: 'violet' },
  ] },
  { year: '2026', events: [
    { label: 'First Class BSc Computer Science', tone: 'accent' },
    { label: 'Shipped liftstore and Weak Link', tone: 'teal' },
    { label: 'Building Price Watch and Trading Floor', tone: 'magenta' },
  ] },
];

const SLOTS = 11;

function Timeline() {
  return (
    <div className="tl" aria-label="Timeline">
      <ol className="tl__years">
        {TIMELINE.map((y) => (
          <li key={y.year} className="tl__year">
            <span className="tl__label">{y.year}</span>
            <ol className="tl__ticks">
              {Array.from({ length: SLOTS }, (_, i) => {
                const k = y.events.length;
                const j = y.events.findIndex((_, n) => Math.round(((n + 1) * SLOTS) / (k + 1)) - 1 === i);
                const ev = y.events[j];
                return ev ? (
                  <li key={i} className={`tl__ev tl__ev--${ev.tone}`} tabIndex={0}>
                    <span className="tl__tip">{ev.label}</span>
                  </li>
                ) : (
                  <li key={i} className="tl__dot" aria-hidden="true" style={{ '--h': `${4 + ((i * 7 + y.year.charCodeAt(3)) % 5) * 3}px` } as React.CSSProperties} />
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
      <div className="tl__now">
        <Icon name="pulse" />
        <span>
          <b>Available now</b>
          <small>Graduate backend roles, London</small>
        </span>
      </div>
    </div>
  );
}

// Glass readouts around the terminal. Every number is from the CV.
function QueryWidget() {
  return (
    <div className="glass w w--query" >
      <p className="w__label">Query time, 4M rows</p>
      <div className="w__bars">
        <div className="w__barrow"><span>Row store</span><b>104.9 ms</b></div>
        <div className="w__track"><i style={{ width: '100%' }} className="w__fill w__fill--slow" /></div>
        <div className="w__barrow"><span>Columnar</span><b className="w__win">5.2 ms</b></div>
        <div className="w__track"><i style={{ width: '5%' }} className="w__fill" /></div>
      </div>
      <p className="w__note">20× faster, half the memory</p>
    </div>
  );
}

function AdoptionWidget() {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="glass w w--ring" >
      <svg viewBox="0 0 100 100" className="ring" aria-hidden="true">
        <circle cx="50" cy="50" r="46" className="ring__ticks" />
        <circle cx="50" cy="50" r={r} className="ring__base" />
        <circle cx="50" cy="50" r={r} className="ring__val" strokeDasharray={`${c * (10 / 12)} ${c}`} />
      </svg>
      <div className="ring__text">
        <b>10/12</b>
        <span>teams</span>
      </div>
      <p className="w__note w__note--center">adopted the tracing app I co-built at American Express</p>
    </div>
  );
}

function AllocWidget() {
  return (
    <div className="glass w w--alloc" >
      <p className="w__label">Allocations per op</p>
      <p className="w__big"><s>62</s> 4</p>
      <div className="w__spark" aria-hidden="true">
        {[62, 62, 61, 62, 4, 4, 4, 4].map((v, i) => (
          <i key={i} style={{ height: `${(v / 62) * 100}%` }} className={v < 10 ? 'is-low' : ''} />
        ))}
      </div>
      <p className="w__note">formance/ledger #1988</p>
    </div>
  );
}

function LoadWidget() {
  return (
    <div className="glass w w--claim" >
      <p className="w__label">Errors under load</p>
      <p className="w__big">0</p>
      <div className="w__load" aria-hidden="true">
        <span><b>1,016</b> req/s</span>
        <span><b>135 ms</b> p99</span>
      </div>
      <p className="w__note">30,000 requests, 50 clients, liftstore gRPC</p>
    </div>
  );
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);

  // The readouts drift a little with the pointer, each column at its own depth.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => { el.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className="hero" id="top">
      <div className="hero__head reveal">
        <div>
          <h1 className="hero__name">Mahfuz Chowdhury</h1>
          <p className="hero__lede">Backend engineer. I build systems that hold up, and measure them to prove it.</p>
        </div>
        <div className="hero__links">
          <a className="iconbtn" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
          <a className="iconbtn" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a className="btn btn--light" href={`mailto:${PROFILE.email}`}>Email me</a>
          <a className="btn btn--dark" href={PROFILE.cv} download onClick={() => trackCv('hero')}><Icon name="download" />CV</a>
        </div>
      </div>

      <div className="reveal"><Timeline /></div>

      <div className="stage-hero reveal" ref={stage}>
        <div className="stage-hero__glow" aria-hidden="true" />
        <svg className="stage-hero__arcs" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="arcA" x1="0" x2="1">
              <stop offset="0" stopColor="#3D5CFF" stopOpacity="0" />
              <stop offset=".35" stopColor="#3D5CFF" />
              <stop offset=".7" stopColor="#9AABFF" />
              <stop offset="1" stopColor="#9AABFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="arc arc--glow" d="M-60 560 C 220 540, 360 330, 600 270 S 1000 80, 1260 40" />
          <path className="arc" d="M-60 560 C 220 540, 360 330, 600 270 S 1000 80, 1260 40" />
          <path className="arc arc--thin" d="M-40 190 C 180 70, 430 50, 640 120 S 1020 340, 1250 300" />
        </svg>
        <div className="stage-hero__col stage-hero__col--l">
          <QueryWidget />
          <AdoptionWidget />
        </div>
        <div className="stage-hero__term"><Terminal /></div>
        <div className="stage-hero__col stage-hero__col--r">
          <AllocWidget />
          <LoadWidget />
        </div>
      </div>
    </header>
  );
}
