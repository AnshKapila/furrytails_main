import { getBaseUrl } from '@/lib/site-url';
import { ARTICLE_AUTHORS, PUBLISHER_NAME, articlePath, getArticle } from '@/lib/journal';
import { faqPlainText, type Faq } from './ArticleFaqs';
import { logoUrl } from '@/lib/seo';
import { JOURNAL_TAKEAWAYS } from '@/data/journal-takeaways';

// BlogPosting + BreadcrumbList + FAQPage for one article, emitted as a single
// @graph so search engines and AI crawlers read them as related entities.
export default function ArticleJsonLd({ slug, faqs }: { slug: string; faqs: Faq[] }) {
  const base = getBaseUrl();
  const a = getArticle(slug);
  const url = `${base}${articlePath(slug)}`;
  const publisher = {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: PUBLISHER_NAME,
    url: base,
    logo: { '@type': 'ImageObject', url: logoUrl() },
  };

  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url,
      headline: a.title.replace(/\.$/, ''),
      description: a.description,
      ...(JOURNAL_TAKEAWAYS[slug]?.length ? { abstract: JOURNAL_TAKEAWAYS[slug].join(' ') } : {}),
      image: {
        '@type': 'ImageObject',
        url: `${base}${a.image.src}`,
        width: a.image.width,
        height: a.image.height,
      },
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      author: ARTICLE_AUTHORS.map((a) => ({
        '@type': 'Person',
        name: a.name,
        jobTitle: a.jobTitle,
        description: a.role,
        knowsAbout: ['Veterinary medicine', 'Dog grooming', 'Cat grooming', 'Pet skin and coat care'],
        worksFor: { '@id': `${base}/#organization` },
      })),
      publisher,
      articleSection: a.category,
      keywords: a.keywords.join(', '),
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'Blog', '@id': `${base}/journal#blog`, name: `${PUBLISHER_NAME} Journal` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${base}/journal` },
        { '@type': 'ListItem', position: 3, name: a.title.replace(/\.$/, ''), item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: faqPlainText(f.a) },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
      }}
    />
  );
}
