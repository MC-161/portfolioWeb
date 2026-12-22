import { NOTES } from '../notes';
import { Icon, type IconName } from './Icon';

const ICON: Record<string, IconName> = { liftstore: 'bolt', riskwatch: 'gauge', formance: 'branch' };

export default function Writing() {
  return (
    <ul className="writing">
      {NOTES.map((n, i) => (
        <li key={n.id} className="reveal" style={{ '--i': i } as React.CSSProperties}>
          <a className="writing__item tile" href={`#notes-${n.id}`}>
            <span className="writing__project"><Icon name={ICON[n.id] ?? 'doc'} />{n.project}</span>
            <span className="writing__title">{n.title}</span>
            <span className="writing__dek">{n.dek}</span>
            <span className="writing__go">Read<Icon name="arrow" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
