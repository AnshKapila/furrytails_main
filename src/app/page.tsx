// Homepage route. A server component so it can own its metadata - the page
// itself is interactive and lives in HomeClient.
//
// The canonical is set here, not in the root layout: a layout-level canonical
// is inherited by every page that doesn't set one, which would point them all
// at the homepage and drop them from the index.

import type { Metadata } from 'next';
import HomeClient, { type HomeVariant } from './HomeClient';
import HomeJournal, { latestArticles } from '@/components/HomeJournal';
import HomeFaq, { HOME_FAQS } from '@/components/HomeFaq';
import { getBaseUrl } from '@/lib/site-url';
import { ARTICLE_AUTHORS, articlePath } from '@/lib/journal';
import {
  HOME_META_DESCRIPTION as DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  jsonLdString,
  orgId,
  pageOpenGraph,
  websiteId,
} from '@/lib/seo';

// Which homepage to show. 'nothing-list' is the "Nothing your pet doesn't need."
// page (live from 23 Oct 2026); set 'classic' to bring back the page as it was
// before, which is kept intact for that. Metadata and JSON-LD are the same for both.
const HOME_VARIANT: HomeVariant = 'nothing-list';

export const metadata: Metadata = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: pageOpenGraph({ url: '/', title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION }),
};

// WebPage + the visible FAQ and journal cards, as one @graph. Every node
// describes something shown on the page: the FAQ answers and article cards come
// from the same data as HomeFaq and HomeJournal. The page's dateModified is the
// newest article it lists, since that is the content that changes.
function homeJsonLd() {
  const base = getBaseUrl();
  const articles = latestArticles();
  const lastModified = articles.map((a) => a.dateModified).sort().at(-1);
  const authors = ARTICLE_AUTHORS.map((a) => ({
    '@type': 'Person',
    name: a.name,
    jobTitle: a.jobTitle,
    description: a.role,
    worksFor: { '@id': orgId() },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${base}/#webpage`,
        url: base,
        name: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        inLanguage: 'en-IN',
        isPartOf: { '@id': websiteId() },
        about: { '@id': orgId() },
        publisher: { '@id': orgId() },
        ...(lastModified ? { dateModified: lastModified } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${base}/#faq`,
        isPartOf: { '@id': `${base}/#webpage` },
        inLanguage: 'en-IN',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
      ...articles.map((a) => {
        const url = `${base}${articlePath(a.slug)}`;
        return {
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          url,
          mainEntityOfPage: url,
          headline: a.title.replace(/\.$/, ''),
          description: a.description,
          image: `${base}${a.image.src}`,
          datePublished: a.datePublished,
          dateModified: a.dateModified,
          author: authors,
          publisher: { '@id': orgId() },
          articleSection: a.category,
          inLanguage: 'en-IN',
        };
      }),
    ],
  };
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd()) }} />
      <HomeClient variant={HOME_VARIANT} journal={<HomeJournal />} faq={<HomeFaq />} />
    </>
  );
}
