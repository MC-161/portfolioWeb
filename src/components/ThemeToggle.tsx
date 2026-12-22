import { useEffect, useState } from 'react';
import { Icon } from './Icon';

type Theme = 'light' | 'dark';

const KEY = 'theme';
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function current(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === 'light' || set === 'dark') return set;
  return systemDark() ? 'dark' : 'light';
}

// Switches between light and dark and remembers the choice. Until someone
// picks, the page follows their system setting.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => setTheme(current());
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const flip = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* storage can be unavailable */ }
    setTheme(next);
  };

  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button type="button" className="theme" onClick={flip} aria-label={label} title={label}>
      <span className={`theme__opt ${theme === 'light' ? 'is-on' : ''}`}><Icon name="sun" /></span>
      <span className={`theme__opt ${theme === 'dark' ? 'is-on' : ''}`}><Icon name="moon" /></span>
    </button>
  );
}
