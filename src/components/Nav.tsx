import { useEffect, useState } from 'react';
import { EXPERIENCE, PROFILE, PROJECTS } from '../data';
import { NOTES } from '../notes';
import { trackCv } from '../track';
import { Icon, type IconName } from './Icon';
import ThemeToggle from './ThemeToggle';

const LINKS: { id: string; label: string; icon: IconName; chip?: string }[] = [
  { id: 'top', label: 'Overview', icon: 'grid' },
  { id: 'experience', label: 'Experience', icon: 'briefcase', chip: `${EXPERIENCE.length}` },
  { id: 'projects', label: 'Projects', icon: 'box', chip: `${PROJECTS.length + 1}` },
  { id: 'open-source', label: 'Open source', icon: 'branch', chip: '#1988' },
  { id: 'writing', label: 'Write-ups', icon: 'doc', chip: `${NOTES.length}` },
  { id: 'skills', label: 'Skills', icon: 'stack' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
];

// Which section is under the reading line.
function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const on = () => {
      const line = window.innerHeight * 0.3;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = ids[ids.length - 1];
      setActive(cur);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [ids]);
  return active;
}

const IDS = LINKS.map((l) => l.id);

export default function Nav({ note }: { note: boolean }) {
  const active = useActive(IDS);
  return (
    <aside className="side" aria-label="Site">
      <div className="side__top">
        <a className="side__mark" href="#top">
          <b>Mahfuz Chowdhury</b>
          <span>Backend engineer</span>
        </a>
        <ThemeToggle />
      </div>

      <nav className="side__nav" aria-label="Sections">
        <ul>
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={note && l.id === 'top' ? '#' : `#${l.id}`}
                className={`side__link ${!note && active === l.id ? 'is-active' : ''}`}
                aria-current={!note && active === l.id ? 'true' : undefined}
              >
                <Icon name={l.icon} />
                <span>{l.label}</span>
                {l.chip && <span className="side__count">{l.chip}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="side__status">
        <p className="side__live"><span className="side__dot" aria-hidden="true" />Available now</p>
        <p className="side__note">Graduate backend roles in London</p>
        <div className="side__actions">
          <a className="btn btn--dark btn--sm" href={PROFILE.cv} download onClick={() => trackCv('nav')}><Icon name="download" />CV</a>
          <a className="side__email" href={`mailto:${PROFILE.email}`}>Email me</a>
        </div>
      </div>
    </aside>
  );
}
