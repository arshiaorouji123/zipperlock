import Link from 'next/link';
import JsonLd from './JsonLd';
import { SECTION_TUTORIALS } from '../lib/tutorials';
import { SITE } from '../lib/site';

interface Props {
  id: string;
  includeSchema?: boolean;
}

/**
 * Reusable SEO-optimised step-by-step tutorial + FAQ block for each ZipperLock section.
 * Emits matching HowTo and FAQPage JSON-LD structured data for visible content.
 */
export default function SectionTutorial({ id, includeSchema = true }: Props) {
  const data = SECTION_TUTORIALS[id];
  if (!data) return null;

  const pageUrl = `${SITE.url}${data.path}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'HowTo',
      name: data.title,
      description: data.intro,
      totalTime: data.estimatedTime,
      url: pageUrl,
      step: data.steps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.title,
        text: s.text,
        url: `${pageUrl}#step-${idx + 1}`,
      })),
    },
  ];

  if (data.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return (
    <section className="section-tutorial" id="tutorial" aria-labelledby={`tutorial-title-${data.id}`}>
      <div className="tutorial-head">
        <div>
          <p className="eyebrow">{data.eyebrow}</p>
          <h2 id={`tutorial-title-${data.id}`}>{data.title}</h2>
          <p className="muted">{data.intro}</p>
        </div>
        {data.guideHref && data.guideLabel && (
          <Link href={data.guideHref} className="btn-ghost sm">
            {data.guideLabel} →
          </Link>
        )}
      </div>

      <ol className="tutorial-steps">
        {data.steps.map((step, i) => (
          <li key={step.title} id={`step-${i + 1}`} className="tutorial-step">
            <span className="tutorial-step-num" aria-hidden>
              {i + 1}
            </span>
            <div className="tutorial-step-body">
              <h3>{step.title}</h3>
              <p className="muted">{step.text}</p>
              {step.tip && (
                <p className="tip">
                  <b>Tip:</b> {step.tip}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {data.faqs.length > 0 && (
        <div className="tutorial-faq">
          <h3>Frequently asked questions</h3>
          <div className="faq">
            {data.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {data.related.length > 0 && (
        <nav className="tutorial-related" aria-label="Related tutorials and sections">
          <span className="small muted">Next steps:</span>
          {data.related.map((r) => (
            <Link key={r.href} href={r.href} className="link">
              {r.label}
            </Link>
          ))}
        </nav>
      )}

      {includeSchema && <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />}
    </section>
  );
}
