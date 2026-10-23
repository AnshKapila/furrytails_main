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

// Generated from docs/journal-drafts/52-natural-origin-index-explained.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'natural-origin-index-explained';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does 99.5% natural origin mean?",
    a: "It means that, calculated under ISO 16128-2, 99.5% of the formula is of natural origin: natural ingredients count fully, derived natural ingredients count for their natural share, and non-natural ingredients count as zero, each weighted by how much is in the formula."
  },
  {
    q: "What is the difference between natural and natural origin?",
    a: "Under ISO 16128, a natural ingredient comes from nature by physical processes or fermentation. A natural origin figure also counts the natural share of derived natural ingredients, which have been chemically processed but are still mostly of natural origin."
  },
  {
    q: "Is a Natural Origin Index a certification?",
    a: "No. ISO 16128 is a calculation method, not a certification scheme. The index describes ingredient origin; it doesn’t rate safety or quality."
  },
  {
    q: "Does water count towards the natural origin percentage?",
    a: "Water is a natural ingredient, so it can be counted, and in most shampoos it is the largest ingredient. ISO 16128-2 allows the index to be calculated with or without water, so compare percentages only when you know how each was worked out."
  },
  {
    q: "Does 99.5% natural origin mean there is nothing synthetic in the product?",
    a: "No. It leaves 0.5%, and derived natural ingredients are chemically processed by definition. The number is about where ingredients come from, not a “no synthetics” claim."
  },
  {
    q: "Is a natural origin product safer for my pet?",
    a: "Not automatically. Natural ingredients can irritate too, and ISO 16128 doesn’t assess safety. Choose a product made for your pet’s species, check the ingredient list, and stop using any product that causes irritation and see your vet."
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
              99.5% Natural Origin: How the Number Is Calculated
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              A percentage looks precise. It’s worth knowing what it measures.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_85%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />

          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              <strong>A Natural Origin Index is a number, calculated under the international standard ISO 16128, that says how much of a product’s formula comes from natural sources.</strong> Each ingredient is sorted into a category (natural, derived natural or non-natural), given an index between 0 and 1, and weighted by how much of it is in the formula. Every Furrytail formula has a Natural Origin Index of <strong>99.5%</strong>, calculated under <strong>ISO 16128-2</strong>. The number describes where ingredients come from. It is not a safety rating or a certification.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is ISO 16128?</h2>

            <p>
              ISO 16128 is an international standard for natural and organic cosmetic ingredients and products. It has two parts:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>ISO 16128-1</strong> defines the ingredient categories: what counts as natural, derived natural or non-natural (and the organic equivalents).</li>
              <li><strong>ISO 16128-2</strong> sets out how to calculate the indexes for an ingredient and for a finished product.</li>
            </ul>

            <p>
              It was written for cosmetics, and pet-grooming brands increasingly use it too, because it is one of the few shared, published methods for putting a number on “natural”.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How are ingredients sorted?</h2>

            <p>
              In broad terms, ISO 16128-1 puts every ingredient into one of three groups:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Natural ingredients</strong>: from plants, animals, microorganisms or minerals, obtained by physical processes such as pressing or distilling, or by fermentation. Water counts here.</li>
              <li><strong>Derived natural ingredients</strong>: natural ingredients that have been chemically processed, where more than half of the molecule still comes from a natural source. Many gentle cleansers, such as amino acid-derived surfactants, sit in this group.</li>
              <li><strong>Non-natural ingredients</strong>: made from petrochemical or other non-natural starting materials.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">How is the Natural Origin Index calculated?</h2>

            <p>
              Under ISO 16128-2, each ingredient gets an index:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>a <strong>natural</strong> ingredient counts as <strong>1</strong></li>
              <li>a <strong>derived natural</strong> ingredient counts for <strong>the share of it that is of natural origin</strong>, worked out by the standard’s methods</li>
              <li>a <strong>non-natural</strong> ingredient counts as <strong>0</strong></li>
            </ul>

            <p>
              The product’s Natural Origin Index is the weighted total: each ingredient’s index multiplied by how much of it is in the formula, added up. <strong>A 99.5% index means that, calculated this way, 99.5% of the formula is of natural origin.</strong>
            </p>

            <p>
              <strong>A simple illustration</strong> (not a real formula): a product that is 80% water, 15% natural plant extracts and oils, 4.5% derived natural ingredients that are entirely of natural origin, and 0.5% non-natural ingredients would score 80 + 15 + 4.5 + 0 = <strong>99.5%</strong>.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/natural-origin-index-explained/img1.webp"
                alt="A small dish of leaves being weighed on a balance beside a notebook"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why does water matter?</h2>

            <p>
              Water is a natural ingredient, and in most shampoos and sprays it is the biggest one. Including it lifts the index, so ISO 16128-2 allows the index to be calculated <strong>with or without water</strong> and expects the basis to be clear. When you compare two “natural origin” percentages, ask whether both were calculated the same way. A brand should be able to tell you.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What doesn’t a Natural Origin Index tell you?</h2>

            <p>
              The standard is deliberately narrow. A Natural Origin Index:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>is not a safety rating.</strong> ISO says the standard doesn’t address safety, and natural ingredients can irritate too.</li>
              <li><strong>is not a certification.</strong> It is a calculation method; ISO doesn’t certify products against it or issue a logo for it.</li>
              <li><strong>doesn’t mean nothing synthetic is inside.</strong> 99.5% leaves 0.5%, and derived natural ingredients are chemically processed by definition.</li>
              <li><strong>doesn’t measure how well a product works</strong>, how it smells or whether it suits your pet.</li>
            </ul>

            <p>
              That’s why we print the <Link href="/journal/the-nothing-list" className={LINK}>Nothing List</Link>, what we left out, and the full ingredient list on every pack, alongside the number. Our longer article <Link href="/journal/what-does-natural-mean-in-pet-care" className={LINK}>what does “natural” actually mean in pet care?</Link> covers natural claims more broadly.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How should I read “natural” on a pet product?</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Look for a number and a standard.</strong> “99.5% natural origin (ISO 16128-2)” says how it was measured. “Natural” on its own doesn’t.</li>
              <li><strong>Check the ingredient list.</strong> The INCI shows what is actually in the bottle. See <Link href="/journal/reading-the-inci-list" className={LINK}>reading an INCI list</Link>.</li>
              <li><strong>Check what’s left out.</strong> A “what’s out” list tells you about the ingredients you might want to avoid.</li>
              <li><strong>Check it’s made for your pet.</strong> Species, pH and fragrance matter more than any percentage.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">What does 99.5% mean on Furrytail products?</h2>

            <p>
              Every Furrytail formula, from the <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link> to the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> and <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link>, has a Natural Origin Index of 99.5% calculated under ISO 16128-2. It tells you where the ingredients come from. What it can’t tell you, we print next to it: what we left out, and every ingredient that’s in, by name. Our <Link href="/brand-facts" className={LINK}>brand facts</Link> page sets out the rest.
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
