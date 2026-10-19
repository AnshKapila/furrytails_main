import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientProviders from '@/components/ClientProviders';
import ArticleFaqs, { type Faq } from '@/components/journal/ArticleFaqs';
import ArticleJsonLd from '@/components/journal/ArticleJsonLd';
import RelatedArticles from '@/components/journal/RelatedArticles';
import ArticleAuthors from '@/components/journal/ArticleAuthors';
import KeyTakeaways from '@/components/journal/KeyTakeaways';
import { articleMetadata, formatArticleDate, getArticle, getRelatedArticles, ARTICLE_BYLINE } from '@/lib/journal';
import type { Metadata } from 'next';

// Generated from docs/journal-drafts/15-fig-neroli.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'fig-and-neroli-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does neroli smell like?",
    a: "Fresh, clean and citrus-floral, with a soft honeyed edge. It is made from the white blossom of the bitter orange tree, so it smells like orange flowers rather than orange juice."
  },
  {
    q: "Is neroli the same as orange oil?",
    a: "No. Orange oil is pressed from the peel. Neroli is steam-distilled from the blossom of the bitter orange tree, Citrus aurantium var. amara, and smells floral rather than fruity."
  },
  {
    q: "What does a fig fragrance smell like?",
    a: "Green and soft: a little milky from the fruit, a little woody and leafy from the tree. It reads as fresh rather than sweet."
  },
  {
    q: "Can I use Fig & Neroli shampoo on my cat?",
    a: "Yes. The Gentle Daily Shampoo is made for dogs and cats. Lather slowly, keep clear of the eyes and rinse until the water runs clean."
  },
  {
    q: "How long does the scent last on my dog?",
    a: "Up to 48 hours. It is IFRA-compliant with no synthetic fragrance, and stays close to the coat rather than filling the room."
  },
  {
    q: "What is the difference between the three Gentle Daily Shampoos?",
    a: "Only the fragrance. Santal & White Tea is woody and calm, Fig & Neroli is fresh and green, and Violet Leaf & Muslin is soft, green and clean. The formula is the same in all three."
  }
];

const LINK = 'underline decoration-[#8D9A83] underline-offset-4';

export default function ArticlePage() {
  return (
    <ClientProviders>
      <div className="min-h-screen bg-[#F8F5F1] text-[#3B3A38] selection:bg-[#8D9A83]/20">
        <Navbar />
        <ArticleJsonLd slug={SLUG} faqs={FAQS} />

        <main className="pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Header */}
          <header className="max-w-[800px] mx-auto px-6 md:px-8 mb-16 md:mb-20">
            <div className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-normal tracking-[0.06em] text-[#8D9A83] uppercase mb-6">
              <Link href="/journal" className="hover:text-[#3B3A38] transition-colors">Journal</Link>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.category}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.readTime}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <time dateTime={ARTICLE.datePublished}>{formatArticleDate(ARTICLE.datePublished)}</time>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE_BYLINE}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#3B3A38] leading-[1.1] mb-8 font-display">
              Fig & Neroli: The Story Behind the Scent
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              One note from the orchard, one from the blossom. Together they smell like a bright morning.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_60%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              Most people pick a dog shampoo by reading the label and then, quietly, by smelling it. Scent is the part of bath day you notice first and remember longest. It is also the part most often handled carelessly, with a heavy synthetic perfume that hits hard and fades in an hour.
            </p>

            <p>
              Fig & Neroli is our freshest scent. This is what goes into it, and why the two notes were paired.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is fig, as a scent?</h2>

            <p>
              Fig is unusual in perfumery because the whole tree smells. The ripe fruit is soft, jammy and faintly milky. The leaves and the green skin are sharper: green, slightly woody, a little like coconut and cut stems. A good fig fragrance borrows from both, so it reads as fresh rather than sweet.
            </p>

            <p>
              In our shampoo the fig comes from <strong>Ficus Carica Fruit Extract</strong>, the INCI name for common fig fruit. It gives the scent its soft, rounded middle – the part that stays close to the coat after the bright top notes lift.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is neroli?</h2>

            <p>
              Neroli is the essential oil of the blossom of the bitter orange tree, <em>Citrus aurantium</em> var. <em>amara</em>. It is not the same as orange oil, which is pressed from the peel. Neroli comes from the small white flowers, which are picked by hand and steam-distilled.
            </p>

            <p>
              Its scent is bright and clean: citrus, but floral rather than juicy, with a honeyed, slightly green edge. It is one of the classic notes of eau de cologne, which tells you how it behaves – fresh, uplifting, never heavy.
            </p>

            <p>
              On our carton it appears as <strong>Citrus Aurantium Amara Flower Oil</strong>. If you ever want to check what a “fresh” or “citrus” pet shampoo actually contains, the <Link href="/journal/reading-the-inci-list" className={LINK}>INCI list</Link> is where to look.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/fig-neroli/img1.webp"
                alt="A beagle wrapped in a linen towel after a bath, with a bowl of figs on the counter behind"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why put fig and neroli together?</h2>

            <p>
              Neroli on its own is lovely but fleeting – bright for a few minutes, then gone. Fig on its own can turn sweet. Together they balance each other: neroli lifts the opening, fig gives it somewhere to land.
            </p>

            <p>
              The result smells like a clean kitchen garden on a cool morning. It is the scent we reach for in summer and the monsoon, when a heavier, woody fragrance can feel like too much in a humid flat.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How it smells on your dog</h2>

            <p>
              You notice neroli first, while you are lathering – fresh and citrus-floral. As the coat dries, the fig comes forward: softer, greener, close to the skin. The scent is IFRA-compliant, uses no synthetic fragrance and stays close to the coat for up to 48 hours.
            </p>

            <p>
              It is deliberately not loud. A dog lives nose-first, and a coat that smells of strong perfume is a coat your dog has to live inside. We wanted something you notice when you bury your face in their neck, not from across the room.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What else is in the bottle</h2>

            <p>
              The scent is the only thing that changes across our three <Link href="/products/gentle-daily-shampoo-fig-neroli" className={LINK}>Gentle Daily Shampoos</Link>. Every bottle is:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>cleansed with amino acid-derived surfactants instead of sulphates</li>
              <li><Link href="/journal/the-probiotic-question" className={LINK}>preserved with probiotics</Link> (Leuconostoc/Radish Root Ferment Filtrate) instead of parabens or MIT</li>
              <li>pH-balanced and made for sensitive skin, with colloidal oatmeal, aloe vera, neem extract, camellia oil and vitamin E</li>
              <li>99.5% natural origin (ISO 16128-2), vet consulted, for dogs and cats</li>
            </ul>

            <p>
              Expect less foam than a supermarket shampoo. That is the point: sulphates make lather, and they also strip the coat. Two passes give the best result.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Is Fig & Neroli the right scent for your dog?</h2>

            <p>
              Choose Fig & Neroli if you like a fresh, citrus-green scent, bathe more often in hot or humid weather, or simply want the lightest of the three. Prefer something warmer? <Link href="/journal/santal-a-primer" className={LINK}>Santal & White Tea</Link> is woody and calm; <Link href="/journal/violet-leaf-and-muslin-scent-notes" className={LINK}>Violet Leaf & Muslin</Link> is soft, green and clean.
            </p>

            <p>
              Can’t decide? The <Link href="/products/bath-ritual-trio" className={LINK}>Bath Ritual Trio</Link> has all three. And <Link href="/products/the-complete-ritual-fig-neroli" className={LINK}>The Complete Ritual – Fig & Neroli</Link> pairs the shampoo with Defense, the Paw Cleaner and Refreshing Mist for the whole routine.
            </p>
          </article>

          <ArticleFaqs faqs={FAQS} />

          <ArticleAuthors />

          <RelatedArticles articles={getRelatedArticles(SLUG)} />
        </main>
        <Footer />
      </div>
    </ClientProviders>
  );
}
