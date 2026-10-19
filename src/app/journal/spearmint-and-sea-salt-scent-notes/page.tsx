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

// Generated from docs/journal-drafts/18-spearmint-sea-salt.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'spearmint-and-sea-salt-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What is the difference between spearmint and peppermint?",
    a: "Peppermint is high in menthol and smells sharp and icy. Spearmint’s main aroma compound is carvone, which smells softer, sweeter and greener."
  },
  {
    q: "Why do my dog’s paws smell like corn chips?",
    a: "It is usually the natural yeast and bacteria that live on the skin between the pads, plus sweat from the paw pads. A sudden strong smell, redness or constant licking needs a vet."
  },
  {
    q: "Is the Paw Cleaner safe if my dog licks its paws?",
    a: "It is formulated without anything unsafe if licked – no synthetic surfactants, parabens, MIT or synthetic fragrance. For external use only; if irritation occurs, stop and consult your vet."
  },
  {
    q: "Do I need to rinse the paw cleaner off?",
    a: "No. Massage it in, then wipe clean with a damp cloth or towel."
  },
  {
    q: "Can I use the Paw Cleaner on my cat?",
    a: "No. The Paw Cleaner is for dogs only."
  },
  {
    q: "Should I clean my dog’s paws after every walk?",
    a: "Yes. It is a daily-use, no-rinse formula made to be used after every walk."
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
              Spearmint & Sea Salt: Why Clean Paws Smell Cool
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              The walk ends at the door. A cool, clean scent makes that moment easier for both of you.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_78%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              The <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link> is the product you use most often – after every walk, in every season. So its scent mattered more than any other. It had to be fresh, never cloying, and pleasant to a dog whose nose is a few centimetres from the foam. We chose spearmint and sea salt.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Spearmint, not peppermint</h2>

            <p>
              Spearmint (<em>Mentha spicata</em>) and peppermint (<em>Mentha × piperita</em>) are close relatives, but they smell and feel different. Peppermint is rich in menthol: sharp, icy, almost medicinal. Spearmint’s main aroma compound is carvone, which gives it a softer, sweeter, greener scent – the mint of chewing gum and fresh chutney rather than of throat lozenges.
            </p>

            <p>
              That softness is why we chose it. It gives the foam a naturally cooling, deodorising finish without the sharp edge. On our carton it appears as <strong>Mentha Spicata Herb Oil</strong>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What sea salt and baking soda do</h2>

            <p>
              The “sea salt” in the name is <strong>Sodium Chloride</strong> on the carton, and it works with <strong>Sodium Bicarbonate</strong> – baking soda. Baking soda is a familiar household deodoriser: it helps neutralise the slightly sour smell that builds up on paws. Together they give the foam its clean, mineral freshness, a little like sea air.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/spearmint-sea-salt/img1.webp"
                alt="A woman wiping a dog’s paw with a soft cloth at the front door after a walk"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why do dog paws smell at all?</h2>

            <p>
              Many owners notice that their dog’s paws smell faintly of corn chips or popcorn. That is common, and usually comes from the yeast and bacteria that naturally live on skin, especially in the warm, slightly damp spaces between the pads. Sweat glands in the paw pads add to it.
            </p>

            <p>
              Add what a city walk leaves behind – construction dust, road residue, monsoon puddles – and paws can carry a lot into the house. A strong, sudden or unpleasant smell, redness, swelling or constant licking is different: that needs a vet, not a cleaner. Our guide to <Link href="/journal/why-is-my-dog-licking-its-paws" className={LINK}>why dogs lick their paws</Link> explains when to worry.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Built to be licked</h2>

            <p>
              Dogs lick their paws. Anything you put on them, they will taste. So the Paw Cleaner is formulated without anything unsafe if licked: no synthetic surfactants, parabens, MIT or synthetic fragrance. It is cleansed with amino acid surfactants, <Link href="/journal/the-probiotic-question" className={LINK}>preserved with probiotics</Link>, and soothed with aloe vera, oat extract, calendula, witch hazel water, panthenol and allantoin.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">The thirty-second ritual</h2>

            <p>
              Pump a small amount onto each paw or onto a damp cloth. Massage gently across each pad and between the toes, then wipe clean with a damp cloth or towel. No rinsing. Dry well between the toes, especially in the monsoon. Our full <Link href="/journal/paw-cleaner-for-dogs-post-walk-paw-care" className={LINK}>after-walk paw care guide</Link> covers the rest.
            </p>

            <p>
              Make it a set: Defense before the walk, the Paw Cleaner after, and Refreshing Mist to finish, in the <Link href="/products/walk-ritual-kit" className={LINK}>Walk Ritual Kit</Link>. Or pair it with the Mist in the <Link href="/products/after-walk-duo-paw-cleaner-refreshing-mist" className={LINK}>After-Walk Duo</Link>.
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
