import { JOURNAL_TAKEAWAYS } from '@/data/journal-takeaways';
import { formatArticleDate, getArticle } from '@/lib/journal';

// "Key takeaways" box between the hero image and the article body: the answer
// first, in a self-contained list that readers can skim and AI answer engines
// can quote. Shows the last-updated date when the article has been revised.
export default function KeyTakeaways({ slug }: { slug: string }) {
  const points = JOURNAL_TAKEAWAYS[slug];
  if (!points?.length) return null;
  const a = getArticle(slug);
  const updated = a.dateModified > a.datePublished;

  return (
    <aside
      aria-labelledby="key-takeaways"
      className="max-w-[700px] mx-auto px-6 md:px-8 mb-14 md:mb-16"
    >
      <div className="border border-[#D8CFC4] bg-[#EDE7DF]/50 px-6 py-7 md:px-8 md:py-8 rounded-[2px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-5">
          <h2
            id="key-takeaways"
            className="text-[0.6875rem] font-normal tracking-[0.25em] uppercase text-[#68735F]"
          >
            Key takeaways
          </h2>
          {updated && (
            <p className="text-[0.6875rem] tracking-[0.06em] text-[#8D9A83]">
              Updated <time dateTime={a.dateModified}>{formatArticleDate(a.dateModified)}</time>
            </p>
          )}
        </div>
        <ul className="space-y-3 text-[0.9375rem] font-light leading-[1.65] text-[#3B3A38]">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] h-[5px] w-[5px] flex-shrink-0 rounded-full bg-[#8D9A83]" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
