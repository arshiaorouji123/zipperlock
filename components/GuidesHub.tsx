'use client';
import Link from 'next/link';
import { useState } from 'react';
import { GUIDES, GUIDE_CATEGORIES, type GuideCategory } from '../lib/guides';
import { SECTION_TUTORIALS } from '../lib/tutorials';

export default function GuidesHub() {
  const [cat, setCat] = useState<GuideCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = GUIDES.filter((g) => {
    const matchCat = cat === 'all' || g.category === cat;
    const matchQuery = !q || g.title.toLowerCase().includes(q) || g.description.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const tutorials = Object.values(SECTION_TUTORIALS);

  return (
    <div className="guides-hub">
      {/* Quick-start 3-step strip */}
      <section className="quickstart-strip" aria-labelledby="qs-title">
        <div className="quickstart-head">
          <h2 id="qs-title">New to ZipperLock? Start in 3 steps</h2>
          <p className="muted small">Go from idea to a sharp phone lock screen in under two minutes.</p>
        </div>
        <ol className="quickstart-steps">
          <li className="qs-card">
            <span className="qs-num" aria-hidden>
              1
            </span>
            <div>
              <h3>Pick a theme or upload a photo</h3>
              <p className="muted small">Start from 47+ ready-made themes or upload your own picture privately in your browser.</p>
              <div className="qs-links">
                <Link href="/themes/">Browse themes</Link>
                <Link href="/studio/">Open Studio</Link>
              </div>
            </div>
          </li>
          <li className="qs-card">
            <span className="qs-num" aria-hidden>
              2
            </span>
            <div>
              <h3>Customise zipper, puller & clock</h3>
              <p className="muted small">Choose from 12 metallic finishes, 17 teeth styles, 22 puller charms, and custom clock typography.</p>
              <div className="qs-links">
                <Link href="/guides/how-to-use-zipperlock-studio/">Studio tutorial</Link>
                <Link href="/styles/">Compare styles</Link>
              </div>
            </div>
          </li>
          <li className="qs-card">
            <span className="qs-num" aria-hidden>
              3
            </span>
            <div>
              <h3>Export & set on your phone</h3>
              <p className="muted small">Download at native resolution and follow our Android or iPhone setup steps for zero blur or overlap.</p>
              <div className="qs-links">
                <Link href="/guides/set-lock-screen-wallpaper-android/">Android setup</Link>
                <Link href="/guides/set-lock-screen-wallpaper-iphone/">iPhone setup</Link>
              </div>
            </div>
          </li>
        </ol>
      </section>

      {/* Filter & Search bar */}
      <div className="guides-toolbar">
        <div className="chip-row" role="radiogroup" aria-label="Guide category">
          <button type="button" role="radio" aria-checked={cat === 'all'} className={`chip ${cat === 'all' ? 'on' : ''}`} onClick={() => setCat('all')}>
            All guides ({GUIDES.length})
          </button>
          {(Object.keys(GUIDE_CATEGORIES) as GuideCategory[]).map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cat === c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {GUIDE_CATEGORIES[c]}
            </button>
          ))}
        </div>
        <label className="guides-search">
          <span className="sr-only">Search guides</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (iPhone, Studio, resolution...)"
          />
        </label>
      </div>

      {/* Editorial 2-column guide grid */}
      {filtered.length === 0 ? (
        <p className="muted empty-note">
          No guides match “{query}”.{' '}
          <button
            type="button"
            className="link"
            onClick={() => {
              setQuery('');
              setCat('all');
            }}
          >
            Reset filters
          </button>
        </p>
      ) : (
        <div className="guides-grid">
          {filtered.map((g) => (
            <article key={g.slug} className="guide-tile">
              <div className="guide-tile-meta">
                <span className="guide-badge">{GUIDE_CATEGORIES[g.category]}</span>
                <span className="small muted">{g.readMins} min read</span>
              </div>
              <h2>
                <Link href={`/guides/${g.slug}/`}>{g.title}</Link>
              </h2>
              <p className="muted small">{g.description}</p>
              <div className="guide-tile-foot">
                <Link href={`/guides/${g.slug}/`} className="link">
                  Read step-by-step guide
                </Link>
                <Link href={g.cta.href} className="chip">
                  {g.cta.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Complete Section & Tool Tutorial Directory */}
      <section className="tutorial-directory" aria-labelledby="dir-title">
        <div className="tutorial-head">
          <div>
            <h2 id="dir-title">Tutorials for every section & tool</h2>
            <p className="muted small">Jump straight to the built-in step-by-step walkthrough at the bottom of any ZipperLock page.</p>
          </div>
        </div>
        <div className="dir-grid">
          {tutorials.map((t) => (
            <Link key={t.id} href={`${t.path}#tutorial`} className="dir-item">
              <b>{t.title.replace(/^How to /, '')}</b>
              <span className="small muted">{t.steps.length} steps · {t.path}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
