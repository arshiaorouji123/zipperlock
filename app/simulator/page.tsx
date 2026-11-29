import type { Metadata } from 'next';
import Link from 'next/link';
import SimulatorApp from '../../components/SimulatorApp';
import SectionTutorial from '../../components/SectionTutorial';
import JsonLd from '../../components/JsonLd';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Zipper Unlock Simulator — Drag to Unzip',
  description:
    'Try an interactive zipper lock screen in your browser: drag the puller to unzip, with realistic metal teeth, zipper sounds and vibration. Pick finishes, pullers and themes.',
  alternates: { canonical: '/simulator/' },
};

export default function SimulatorPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="eyebrow">Unlock simulator</p>
        <h1>Drag the puller. Hear the zip.</h1>
        <p className="muted">Pull past halfway to unlock. Change the metal, teeth and sound to find your favourite feel.</p>
        <div className="head-help">
          <a href="#tutorial" className="chip">
            How the simulator works ↓
          </a>
          <Link href="/guides/zipper-lock-screen-apps-vs-wallpapers/" className="chip">
            Apps vs Wallpapers guide
          </Link>
        </div>
      </div>
      <SimulatorApp />
      <SectionTutorial id="simulator" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication',
              name: 'ZipperLock Unlock Simulator',
              url: `${SITE.url}/simulator/`,
              applicationCategory: 'EntertainmentApplication',
              operatingSystem: 'Any (web browser)',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Simulator', item: `${SITE.url}/simulator/` },
              ],
            },
          ],
        }}
      />
    </div>
  );
}
