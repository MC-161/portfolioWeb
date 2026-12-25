import { useState, type ReactNode } from 'react';
import { EARLIER, FEATURED, PROJECTS, type Project } from '../data';
import QueryRace from './demos/QueryRace';
import MonteCarlo from './demos/MonteCarlo';
import JobClaim from './demos/JobClaim';
import OrderBook from './demos/OrderBook';
import Num from './Num';
import { Icon } from './Icon';
import ProductVideo from './ProductVideo';
import Architecture from './Architecture';
import { FLOOR, LIFTSTORE, PRICEWATCH, RISKWATCH } from '../diagrams';

interface View { id: string; label: string; render: () => ReactNode }
interface Showcase { chip: string; tone: string; stat?: string; unit?: string; statLabel?: string; views: View[] }

// What each project shows: the real product where there is one, how it is
// built, and a small live model of the core idea.
const SHOWCASE: Showcase[] = [
  {
    chip: '20× faster', tone: 'blue', stat: '5.2', unit: 'ms', statLabel: 'per query',
    views: [
      { id: 'demo', label: 'Product', render: () => <ProductVideo src="media/liftstore.mp4" poster="media/liftstore.jpg" address="weak-link.vercel.app" sound label="Walkthrough of Weak Link: enter your lifts, see which one is holding you back, try what-if numbers and other weight classes, and pick your third attempt." /> },
      { id: 'arch', label: 'Architecture', render: () => <Architecture d={LIFTSTORE} id="ls" /> },
      { id: 'bench', label: 'Benchmark', render: () => <QueryRace /> },
    ],
  },
  {
    chip: '10,000 paths', tone: 'violet', stat: '0.41', unit: 's', statLabel: 'per run',
    views: [
      { id: 'demo', label: 'Product', render: () => <ProductVideo src="media/riskwatch.mp4" poster="media/riskwatch.jpg" address="riskwatch1.vercel.app" sound label="Walkthrough of Risk Watch, a beginner’s way into investing: finance terms in plain English, $100,000 of paper money, a first stock, how much you could lose, a 10,000-path Monte Carlo, spreading your risk, and practising on past markets." /> },
      { id: 'arch', label: 'Architecture', render: () => <Architecture d={RISKWATCH} id="rw" /> },
      { id: 'model', label: 'Monte Carlo', render: () => <MonteCarlo /> },
    ],
  },
  {
    chip: 'Mac app', tone: 'teal', stat: '0', statLabel: 'double claims',
    views: [
      { id: 'demo', label: 'Product', render: () => <ProductVideo src="media/pricewatch.mp4" poster="media/pricewatch.jpg" address="github.com/MC-161/priceWatch" sound label="Walkthrough of Price Watch: paste a product link, name your price, and get one alert when the price drops to it. No account, and it runs on your Mac." /> },
      { id: 'model', label: 'Claim design', render: () => <JobClaim /> },
      { id: 'arch', label: 'Architecture', render: () => <Architecture d={PRICEWATCH} id="pw" /> },
    ],
  },
  {
    chip: 'In progress', tone: 'ember', statLabel: 'replays byte for byte',
    views: [
      { id: 'demo', label: 'Product', render: () => <ProductVideo src="media/tradingfloor.mp4" poster="media/tradingfloor.jpg" address="Trading Floor, coming soon" sound label="Trailer for Trading Floor, a party game: each player privately learns part of what a company is worth, then everyone trades live from their phones against one order book on the TV until the real value is revealed." /> },
      { id: 'model', label: 'Order book', render: () => <OrderBook /> },
      { id: 'arch', label: 'Architecture', render: () => <Architecture d={FLOOR} id="tf" /> },
    ],
  },
];

function Stage({ s, i, name }: { s: Showcase; i: number; name: string }) {
  const [active, setActive] = useState(s.views[0].id);
  const view = s.views.find((v) => v.id === active) ?? s.views[0];
  const base = `stage-${i}`;
  return (
    <div className={`stage aura aura--${s.tone}`}>
      <div className="stage__top">
        <div className="tabs" role="tablist" aria-label={`${name}: what to show`}>
          {s.views.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              id={`${base}-tab-${v.id}`}
              aria-selected={v.id === view.id}
              aria-controls={`${base}-panel`}
              className="tab"
              onClick={() => setActive(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <span className="pill pill--glass">{s.chip}</span>
      </div>
      <div className="stage__panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${view.id}`} key={view.id}>
        {view.render()}
      </div>
    </div>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const s = SHOWCASE[i];
  return (
    <article className="project tile reveal">
      <header className="project__head">
        <div>
          <p className="project__kind"><span className={`swatch swatch--${s.tone}`} aria-hidden="true" />{p.kind}<span className="project__period">{p.period}</span></p>
          <h3 className="project__name">{p.name}</h3>
        </div>
        <div className="project__stat">
          {s.stat && <Num value={s.stat} unit={s.unit} />}
          <span className="project__statlabel">{s.statLabel}</span>
        </div>
      </header>
      <div className="project__body">
        <div className="project__text">
          <ul className="project__points">
            {p.points.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <ul className="chips" aria-label="Stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="project__links">
            {p.live && <a className="btn btn--dark btn--sm" href={p.live} target="_blank" rel="noreferrer">Try it live<Icon name="arrow" /></a>}
            {p.note && <a className="btn btn--light btn--sm" href={`#notes-${p.note}`}>Write-up</a>}
            {p.repo
              ? <a className="btn btn--light btn--sm" href={p.repo} target="_blank" rel="noreferrer"><Icon name="github" />Code</a>
              : <span className="project__status">{p.status}, code not public yet</span>}
          </p>
        </div>
        <Stage s={s} i={i} name={p.name} />
      </div>
    </article>
  );
}

export default function Projects() {
  const all = [FEATURED, ...PROJECTS];
  return (
    <>
      <div className="projects">
        {all.map((p, i) => <ProjectRow key={p.name} p={p} i={i} />)}
      </div>
      <div className="earlier reveal">
        <h3 className="earlier__title">Earlier work</h3>
        <ul className="earlier__list">
          {EARLIER.map((e) => (
            <li key={e.name}>
              <a className="earlier__item" href={e.repo} target="_blank" rel="noreferrer">
                <b>{e.name}</b>
                <span>{e.note}</span>
                <Icon name="arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
