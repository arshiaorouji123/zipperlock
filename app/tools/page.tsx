import type { Metadata } from 'next';
import Link from 'next/link';
import SectionTutorial from '../../components/SectionTutorial';
import JsonLd from '../../components/JsonLd';
import { SITE } from '../../lib/site';
import { TOOLS } from '../../lib/tools';

export const metadata: Metadata = {
  title: 'Free Wallpaper & Zipper Design Tools',
  description:
    'Free browser tools for lock screen wallpapers: zipper colour studio, wallpaper cropper, resolution converter, background effects, background remover, zipper sounds and more.',
  alternates: { canonical: '/tools/' },
};

export default function ToolsHub() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="eyebrow">Creative tools</p>
        <h1>Tools for better lock screens</h1>
        <p className="muted">Every tool runs in your browser. Your images are never uploaded.</p>
        <div className="head-help">
          <a href="#tutorial" className="chip">
            How to use these tools ↓
          </a>
          <Link href="/guides/" className="chip">
            All guides & tutorials
          </Link>
        </div>
      </div>
      <div className="tool-grid tools-hub">
        {TOOLS.map((t) => (
          <Link key={t.slug} href={t.href} className="tool">
            <span className="tool-icon" aria-hidden>
              {t.icon}
            </span>
            <b>{t.name}</b>
            <span>{t.blurb}</span>
          </Link>
        ))}
      </div>
      <SectionTutorial id="tools" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'Free Wallpaper & Zipper Design Tools',
              url: `${SITE.url}/tools/`,
              description: 'Free browser-based tools for lock screen wallpapers and custom zipper designs.',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE.url}/tools/` },
              ],
            },
          ],
        }}
      />
    </div>
  );
}
