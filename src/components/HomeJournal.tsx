import Image from 'next/image';
import Link from 'next/link';
import { ARTICLE_BYLINE, JOURNAL_ARTICLES, articlePath, formatArticleDate, type JournalArticle } from '@/lib/journal';

// "From the Journal" on the homepage: the three newest articles, with their
// date and byline visible. A server component handed to HomeClient as a prop,
// so the 2,000-line article registry never ships in the homepage bundle.
//
// app/page.tsx emits the matching BlogPosting JSON-LD from the same list.

/** Newest first by publication date; ties keep registry order (newest on top). */
export function latestArticles(count = 3): JournalArticle[] {
  return [...JOURNAL_ARTICLES]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, count);
}

export default function HomeJournal() {
  const articles = latestArticles();

  return (
    <section
      id="journal"
      aria-labelledby="home-journal-heading"
      className="py-16 md:py-20 bg-[#F8F5F1] border-t border-[#E9E2D7]"
      data-kite-surface="home.journal"
      data-kite-surface-type="content"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="flex items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-[0.625rem] font-normal tracking-[0.25em] uppercase text-[#8D9A83] mb-3">The Journal</p>
            <h2
              id="home-journal-heading"
              className="text-[#3B3A38] leading-[1.15]"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2rem, 3.2vw, 2.625rem)', fontWeight: 300 }}
            >
              Grooming guides, written by vets.
            </h2>
          </div>
          <Link
            href="/journal"
            className="hidden sm:inline-block text-[0.75rem] font-medium tracking-[0.04em] uppercase text-[#3B3A38] underline decoration-[#8D9A83] underline-offset-4 whitespace-nowrap"
          >
            All articles
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {articles.map((article) => (
            <article key={article.slug} className="flex flex-col">
              <Link href={articlePath(article.slug)} className="group flex flex-col gap-5 outline-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#E9E2D7]">
                  <Image
                    src={article.cardImageSrc ?? article.image.src}
                    alt={article.image.alt}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="text-[0.6875rem] font-normal tracking-[0.06em] text-[#8D9A83] uppercase flex items-center gap-2">
                  <span>{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-[#D8CFC4]" />
                  <time dateTime={article.datePublished}>{formatArticleDate(article.datePublished)}</time>
                </div>
                <h3
                  className="text-[#3B3A38] leading-[1.2] transition-colors duration-300 group-hover:text-[#68735F]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(1.375rem, 2vw, 1.625rem)', fontWeight: 400 }}
                >
                  {article.title}
                </h3>
              </Link>
              <p className="author mt-3 text-[0.75rem] font-light text-[#68735F]">{ARTICLE_BYLINE}</p>
            </article>
          ))}
        </div>

        <div className="sm:hidden mt-10 flex justify-center">
          <Link
            href="/journal"
            className="text-[0.75rem] font-medium tracking-[0.04em] uppercase text-[#3B3A38] underline decoration-[#8D9A83] underline-offset-4"
          >
            All articles
          </Link>
        </div>
      </div>
    </section>
  );
}
