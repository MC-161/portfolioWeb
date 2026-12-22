import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  sub?: string;
  aside?: ReactNode;
  children: ReactNode;
}

export default function Section({ id, title, sub, aside, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section__head reveal">
        <div>
          <h2 id={`${id}-title`} className="section__title">{title}</h2>
          {sub && <p className="section__sub">{sub}</p>}
        </div>
        {aside}
      </header>
      {children}
    </section>
  );
}
