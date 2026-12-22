import { SKILLS } from '../data';
import { Icon, type IconName } from './Icon';

const ICON: IconName[] = ['doc', 'layers', 'stack', 'grid'];

export default function Skills() {
  return (
    <dl className="skills">
      {SKILLS.map((s, i) => (
        <div className="skills__group tile reveal" key={s.group}>
          <dt><Icon name={ICON[i % ICON.length]} />{s.group}<span className="skills__count">{s.items.length}</span></dt>
          <dd><ul className="chips">{s.items.map((t) => <li key={t}>{t}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}
