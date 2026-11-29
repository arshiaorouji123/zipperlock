'use client';
import { useState } from 'react';
import ZipperDemo from './ZipperDemo';
import { THEMES } from '../lib/presets';

const HERO_PRESETS = [
  { id: 'theme-cute-kitty-hat', short: 'Kitty Pink' },
  { id: 'theme-black-purple-rose', short: 'Royal Rose' },
  { id: 'theme-fire-wolf-flame', short: 'Fire Wolf' },
  { id: 'theme-gaming-cyber-setup', short: 'Cyber Neon' },
]
  .map((item) => ({ ...item, theme: THEMES.find((t) => t.id === item.id) }))
  .filter((item): item is { id: string; short: string; theme: (typeof THEMES)[number] } => Boolean(item.theme));

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const current = HERO_PRESETS[active]?.theme ?? THEMES[0];

  return (
    <div className="hero-phone-wrap">
      <div className="hero-orb hero-orb-gold" aria-hidden />
      <div className="hero-orb hero-orb-violet" aria-hidden />
      <div className="hero-phone">
        <ZipperDemo
          key={current.id}
          design={current.design}
          autoPeek
          sound="metal"
          label={`${current.name} zipper lock demo — drag the puller down`}
        />
      </div>
      <div className="hero-switcher" role="group" aria-label="Switch hero theme">
        {HERO_PRESETS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            className={`chip ${idx === active ? 'on' : ''}`}
            onClick={() => setActive(idx)}
          >
            {p.short}
          </button>
        ))}
      </div>
      <p className="hero-hint">Drag the puller down or tap a style above</p>
    </div>
  );
}
