import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import Studio from '../../components/Studio';
import SectionTutorial from '../../components/SectionTutorial';
import JsonLd from '../../components/JsonLd';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Zipper Lock Studio — Create Your Zipper Lock Screen',
  alternates: { canonical: '/studio/' },
  description:
    'Upload a photo, pick a gold, silver or purple zipper, add a clock and download a full-resolution zipper lock screen wallpaper. Works in your browser, no account needed.',
};

export default function StudioPage() {
  return (
    <div className="wrap studio-page">
      <div className="studio-head">
        <div>
          <h1>Zipper Lock Studio</h1>
          <p className="muted">Everything updates live. Your photo never leaves this device.</p>
        </div>
        <div className="head-help">
          <a href="#tutorial" className="chip">
            Step-by-step tutorial ↓
          </a>
          <Link href="/guides/how-to-use-zipperlock-studio/" className="chip">
            Full Studio guide
          </Link>
        </div>
      </div>
      <Suspense fallback={<div className="studio-fallback">Loading the studio…</div>}>
        <Studio />
      </Suspense>
      <SectionTutorial id="studio" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication',
              name: 'ZipperLock Studio',
              url: `${SITE.url}/studio/`,
              applicationCategory: 'DesignApplication',
              operatingSystem: 'Any (web browser)',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              featureList: 'Photo upload and adjustment, metallic zipper styles, clock and text, layers, undo/redo, local projects, PNG/JPEG export at native phone resolutions',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Studio', item: `${SITE.url}/studio/` },
              ],
            },
          ],
        }}
      />
    </div>
  );
}
