import { useEffect, useRef, useState } from 'react';

interface Props {
  src: string;
  poster: string;
  address: string;
  label: string;
  sound?: boolean; // the video has a voiceover, so offer a sound button
}

// A product walkthrough in a glass browser frame. It plays only while on
// screen, never autoplays for people who ask for reduced motion, and can be paused.
// It always starts muted; turning sound on restarts it so the voiceover makes sense.
export default function ProductVideo({ src, poster, address, label, sound }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced && !userPaused) v.play().catch(() => setPaused(true));
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, userPaused]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { setUserPaused(false); v.play().catch(() => undefined); }
    else { setUserPaused(true); v.pause(); }
  };

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    if (!v.muted) { v.muted = true; return; }
    // Only one voiceover at a time.
    document.querySelectorAll('video').forEach((o) => { o.muted = true; });
    v.muted = false;
    v.currentTime = 0;
    setUserPaused(false);
    v.play().catch(() => undefined);
  };

  return (
    <figure className="browser">
      <div className="browser__bar">
        <span className="browser__addr">{address}</span>
      </div>
      <div className="browser__screen">
        <video
          ref={video}
          src={src}
          poster={poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        />
        {sound && (
          <button type="button" className="browser__toggle browser__toggle--sound" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 6v4h2.5L8 13V3L4.5 6z" />
              {muted
                ? <path className="browser__wave" d="M10.5 6l4 4M14.5 6l-4 4" />
                : <path className="browser__wave" d="M10.5 5.8a3 3 0 0 1 0 4.4M12.4 3.9a5.7 5.7 0 0 1 0 8.2" />}
            </svg>
          </button>
        )}
        <button type="button" className="browser__toggle" onClick={toggle} aria-label={paused ? 'Play demo' : 'Pause demo'}>
          {paused
            ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" /></svg>
            : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" /></svg>}
        </button>
      </div>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
