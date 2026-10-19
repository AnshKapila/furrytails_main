import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPage, { COMPANY, POLICY_LINK, type PolicySection } from '@/components/PolicyPage';
import { ARTICLE_AUTHORS } from '@/lib/journal';

export const metadata: Metadata = {
  title: 'Editorial Policy: How We Write the Journal | Furrytail',
  description:
    'How the Furrytail Journal is written and checked: our veterinarian authors, how product claims are sourced, how we use evidence and AI tools, and corrections.',
  alternates: { canonical: '/editorial-policy' },
};

// Readers, search engines and AI answer engines weigh who stands behind
// health-adjacent advice. This page states the process the journal actually
// follows - keep it true. If the process changes, change this page and its date.
const sections: PolicySection[] = [
  {
    heading: 'Who writes the journal',
    items: [
      {
        label: 'Our authors',
        body: (
          <p>
            Journal articles are published under the names of our two veterinarians:{' '}
            {ARTICLE_AUTHORS.map((a, i) => (
              <span key={a.name}>
                {i > 0 && ' and '}
                <strong>{a.name}</strong> ({a.role})
              </span>
            ))}
            . Every article ends with an &ldquo;About the authors&rdquo; section.
          </p>
        ),
      },
      {
        label: 'Who it is for',
        body: (
          <p>
            Dog and cat owners in India. We write about grooming, coat and skin care, and the seasons that shape them here -
            monsoon, summer heat, winter smog, Diwali.
          </p>
        ),
      },
    ],
  },
  {
    heading: 'How we handle claims',
    items: [
      {
        label: 'Product facts come from the packaging',
        body: (
          <p>
            Ingredients, directions, sizes and claims for our products are taken from the printed cartons. If an article and a
            carton ever disagree, the carton is right and we correct the article.
          </p>
        ),
      },
      {
        label: 'Grooming is not treatment',
        body: (
          <p>
            Our products are grooming products, not medicines. We do not claim they treat skin conditions, infections, ticks
            already attached, hair loss or anxiety, and articles say plainly when something is a job for a vet.
          </p>
        ),
      },
      {
        label: 'Evidence',
        body: (
          <p>
            Where we describe research, we say what kind it is and keep human, laboratory and veterinary evidence separate.
            Standards such as ISO 16128-2 and IFRA are described for what they measure, not as a promise of safety.
          </p>
        ),
      },
    ],
  },
  {
    heading: 'How articles are produced',
    items: [
      {
        label: 'Use of AI tools',
        body: (
          <p>
            We may use AI tools to help research, outline or draft. A person checks every article before it is published, with
            particular care over the details AI tools are known to get subtly wrong: numbers, directions, ingredient names and
            who said what. AI tools are never the final editor.
          </p>
        ),
      },
      {
        label: 'Images',
        body: (
          <p>
            Some illustrative photographs in the journal are AI-generated. Product photographs show our real products.
          </p>
        ),
      },
      {
        label: 'Commercial interest',
        body: (
          <p>
            Furrytail makes and sells the products our articles mention, and we link to them. We say what each product is for
            and what it is not for, and we recommend a vet, a groomer or another approach when that is the better answer.
          </p>
        ),
      },
    ],
  },
  {
    heading: 'Updates and corrections',
    items: [
      {
        label: 'Dates',
        body: (
          <p>
            Every article shows its publish date, and an &ldquo;Updated&rdquo; date when its content changes.
          </p>
        ),
      },
      {
        label: 'Spotted a mistake?',
        body: (
          <p>
            Email{' '}
            <a href={`mailto:${COMPANY.email}`} className={POLICY_LINK}>
              {COMPANY.email}
            </a>
            . We check every report and correct errors promptly. Our official product facts are on the{' '}
            <Link href="/brand-facts" className={POLICY_LINK}>
              brand facts page
            </Link>
            .
          </p>
        ),
      },
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <PolicyPage
      title="Editorial policy"
      intro={
        <p>
          How the <Link href="/journal" className={POLICY_LINK}>Furrytail Journal</Link> is written, sourced and checked.
        </p>
      }
      lastUpdated="2026-10-15"
      sections={sections}
      pageId="editorial-policy"
    />
  );
}
