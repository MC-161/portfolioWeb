import { OPEN_SOURCE as os } from '../data';
import Num from './Num';
import { Icon } from './Icon';

export default function OpenSource() {
  const speedup = Math.round(os.before / os.after);
  return (
    <article className="oss tile reveal">
      <div className="oss__figure aura aura--violet">
        <p className="aura__label">ns per pattern match</p>
        <div className="oss__nums">
          <div>
            <Num value={os.before.toLocaleString()} unit="ns" className="num--dim" />
            <span>before</span>
          </div>
          <div>
            <Num value={String(os.after)} unit="ns" className="num--xl" />
            <span>after, about {speedup}× faster</span>
          </div>
        </div>
        <div className="oss__allocs" aria-label="Allocations per operation: 62 before, 4 after">
          {[62, 62, 61, 62, 4, 4, 4, 4].map((v, i) => (
            <i key={i} style={{ height: `${(v / 62) * 100}%` }} className={v < 10 ? 'is-low' : ''} />
          ))}
          <span>allocs/op, 62 to 4</span>
        </div>
      </div>
      <div className="oss__text">
        <p className="project__kind"><span className="swatch swatch--violet" aria-hidden="true" />Pull request, reviewed and closed by the maintainers</p>
        <h3 className="project__name">{os.repo} <span className="oss__pr">#{os.pr}</span></h3>
        <p className="oss__what">{os.what}.</p>
        <ul className="project__points">
          {os.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
        <p className="project__links">
          <a className="btn btn--dark btn--sm" href="#notes-formance">Read the write-up</a>
          <a className="btn btn--light btn--sm" href={os.url} target="_blank" rel="noreferrer"><Icon name="github" />Pull request</a>
        </p>
      </div>
    </article>
  );
}
