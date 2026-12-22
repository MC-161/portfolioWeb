// Thin line icons on a 20 px grid, drawn to match Geist's stroke weight.
const P = {
  grid: <><rect x="3.5" y="3.5" width="5.5" height="5.5" rx="1.6" /><rect x="11" y="3.5" width="5.5" height="5.5" rx="1.6" /><rect x="3.5" y="11" width="5.5" height="5.5" rx="1.6" /><rect x="11" y="11" width="5.5" height="5.5" rx="1.6" /></>,
  briefcase: <><rect x="3" y="6.5" width="14" height="10" rx="2.2" /><path d="M7.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 12.5 5v1.5M3 11h14" /></>,
  spark: <path d="M10 3v3.2M10 13.8V17M3 10h3.2M13.8 10H17M5.1 5.1l2.2 2.2M12.7 12.7l2.2 2.2M14.9 5.1l-2.2 2.2M7.3 12.7l-2.2 2.2" />,
  branch: <><circle cx="6" cy="5" r="1.8" /><circle cx="6" cy="15" r="1.8" /><circle cx="14" cy="7" r="1.8" /><path d="M6 6.8v6.4M14 8.8c0 3.2-8 2-8 4.4" /></>,
  doc: <><path d="M5.5 3h6l3.5 3.5V16a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M11.5 3v3.5H15M7.5 10.5h5M7.5 13.5h3.5" /></>,
  stack: <><path d="m10 3 7 3.5-7 3.5-7-3.5L10 3Z" /><path d="m3 10 7 3.5 7-3.5M3 13.5 10 17l7-3.5" /></>,
  mail: <><rect x="3" y="4.5" width="14" height="11" rx="2.2" /><path d="m3.5 6 6.5 5 6.5-5" /></>,
  arrow: <path d="M5 15 15 5M8 5h7v7" />,
  github: <path d="M10 2.8a7.2 7.2 0 0 0-2.3 14c.4.1.5-.1.5-.3v-1.3c-2 .4-2.4-.9-2.4-.9-.3-.8-.8-1-.8-1-.7-.5 0-.5 0-.5.7.1 1.1.8 1.1.8.6 1.1 1.7.8 2.1.6 0-.5.3-.8.5-1-1.6-.2-3.3-.8-3.3-3.6 0-.8.3-1.4.7-1.9 0-.2-.3-.9.1-1.9 0 0 .6-.2 2 .7a6.8 6.8 0 0 1 3.6 0c1.4-.9 2-.7 2-.7.4 1 .1 1.7.1 1.9.5.5.7 1.1.7 1.9 0 2.8-1.7 3.4-3.3 3.6.3.2.5.7.5 1.3v2c0 .2.1.4.5.3A7.2 7.2 0 0 0 10 2.8Z" />,
  linkedin: <><rect x="3" y="3" width="14" height="14" rx="3" /><path d="M6.8 9v4.8M6.8 6.6v.1M9.6 13.8V9m0 2.4c0-1.5 3.6-2 3.6.4v2" /></>,
  bolt: <path d="M11 2.8 4.8 11h5L9 17.2 15.2 9h-5L11 2.8Z" />,
  pulse: <path d="M2.5 10h3.2l1.8-4.5 3 9 2-6 1.3 1.5h3.7" />,
  gauge: <><path d="M3.5 13.5a6.5 6.5 0 1 1 13 0" /><path d="m10 13.5 3-4" /></>,
  layers: <><rect x="3.5" y="3.5" width="9" height="9" rx="2" /><rect x="7.5" y="7.5" width="9" height="9" rx="2" /></>,
  download: <path d="M10 3.5v9M6.5 9 10 12.5 13.5 9M4 16h12" />,
  close: <path d="m6 6 8 8M14 6l-8 8" />,
  box: <><path d="M10 2.8 16.5 6.4v7.2L10 17.2 3.5 13.6V6.4L10 2.8Z" /><path d="M3.8 6.6 10 10l6.2-3.4M10 10v7" /></>,
  sun: <><circle cx="10" cy="10" r="3.4" /><path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3" /></>,
  moon: <path d="M15.8 12.2A6.6 6.6 0 0 1 7.8 4.2a6.6 6.6 0 1 0 8 8Z" />,
};

export type IconName = keyof typeof P;

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const solid = name === 'github';
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name]}
    </svg>
  );
}
