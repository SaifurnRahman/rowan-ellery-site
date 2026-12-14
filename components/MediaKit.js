'use client';
import { useState } from 'react';

// Put the real files in /public/media and set `href` to enable downloads.
const KIT = [
  { title: 'Speaker one-sheet', note: 'PDF', href: null },
  { title: 'Headshot pack', note: 'ZIP · 6 photos', href: null },
  { title: 'MC intro script', note: 'Read aloud · 45 sec', href: null },
  { title: 'Stage & AV needs', note: 'Tech rider', href: null },
];

export default function MediaKit() {
  const [msg, setMsg] = useState('');
  return (
    <>
      <div className="kit">
        {KIT.map((k) =>
          k.href ? (
            <a key={k.title} href={k.href} download className="kitlink">
              <b>{k.title}</b><span>{k.note}</span>
            </a>
          ) : (
            <button key={k.title} type="button" onClick={() => setMsg('Files coming soon. Ask Rowan’s team for the kit.')}>
              <b>{k.title}</b><span>{k.note}</span>
            </button>
          )
        )}
      </div>
      <p className="tag" id="kitmsg" aria-live="polite">{msg}</p>
    </>
  );
}
