import type { Metadata } from 'next';
import GuidesHub from '../../components/GuidesHub';
import JsonLd from '../../components/JsonLd';
import { GUIDES } from '../../lib/guides';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Lock Screen Tutorials & Wallpaper Guides',
  description:
    'Step-by-step tutorials for ZipperLock Studio, Themes, Design Library, Simulator, and all browser tools, plus Android and iPhone lock screen setup guides.',
  alternates: { canonical: '/guides/' },
};

export default function GuidesIndex() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="eyebrow">Guides & Tutorials</p>
        <h1>Step-by-step lock screen tutorials</h1>
        <p className="muted">
          Learn how to use every ZipperLock tool, customise metallic zippers, and set crisp wallpapers on Android or iPhone.
        </p>
      </div>
      <GuidesHub />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: 'ZipperLock Guides & Tutorials',
              url: `${SITE.url}/guides/`,
              numberOfItems: GUIDES.length,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE.url}/guides/` },
              ],
            },
          ],
        }}
      />
    </div>
  );
}
