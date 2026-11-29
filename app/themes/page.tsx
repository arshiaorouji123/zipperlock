import type { Metadata } from 'next';
import Link from 'next/link';
import ThemeLibrary from '../../components/ThemeLibrary';
import SectionTutorial from '../../components/SectionTutorial';
import JsonLd from '../../components/JsonLd';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Zipper Lock Screen Themes — Ready-made Looks',
  description:
    'Complete zipper lock screen themes that set the background, zipper and clock in one tap. Love & romance, luxury diamond, cyber neon, kawaii aesthetic, dark gothic and steel collections.',
  alternates: { canonical: '/themes/' },
};

export default function ThemesPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="eyebrow">Theme library</p>
        <h1>Complete looks, ready to customise</h1>
        <p className="muted">Each theme combines a background, zipper style and clock design. Open one and swap in your own photo.</p>
        <div className="head-help">
          <a href="#tutorial" className="chip">
            How to customise themes ↓
          </a>
          <Link href="/guides/how-to-customize-zipper-themes/" className="chip">
            Full Theme guide
          </Link>
        </div>
      </div>
      <ThemeLibrary />
      <SectionTutorial id="themes" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'Zipper Lock Screen Themes',
              url: `${SITE.url}/themes/`,
              description: 'Complete zipper lock screen themes with matched wallpapers, metallic zippers, and clocks.',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Themes', item: `${SITE.url}/themes/` },
              ],
            },
          ],
        }}
      />
    </div>
  );
}
