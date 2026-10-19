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

// Generated from docs/journal-drafts/20-vetiver-cypress.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'vetiver-and-cypress-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Is vetiver the same as khus?",
    a: "Yes. Khus is the common Indian name for vetiver, the grass whose fragrant roots are used for cooling screens, sherbet and perfume."
  },
  {
    q: "What does vetiver smell like?",
    a: "Earthy, woody and slightly smoky, with a cool, damp-green freshness, like soil after rain."
  },
  {
    q: "Does vetiver repel ticks?",
    a: "In Defense, vetiver root oil and cypress oil help deter ticks and fleas through scent, with neem extract as a further deterrent. It is a repellent, not a treatment, and it does not kill ticks."
  },
  {
    q: "Does Defense contain permethrin or fipronil?",
    a: "No. It contains no permethrin, synthetic pyrethroids, DEET, fipronil or synthetic pesticides."
  },
  {
    q: "Can I use Defense on my cat?",
    a: "No. Defense is formulated for dogs only."
  },
  {
    q: "How often should I spray Defense on my dog?",
    a: "Before each walk in tick-active environments. Apply 6–8 sprays from 20 cm and let it dry completely before walking."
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
              Vetiver & Cypress: Khus, Hinoki and the Walk Ahead
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Earthy, green and grounded. The scent that goes on before every walk.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_68%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              If you grew up in India, you already know vetiver – you just know it as <strong>khus</strong>. It is the fibrous root woven into the screens that hung in doorways before air conditioning, splashed with water so the breeze came through cool and fragrant. It is the green of khus sherbet. And it is the heart of our Defense spray.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is vetiver?</h2>

            <p>
              Vetiver (<em>Chrysopogon zizanioides</em>, often still listed by its older name <em>Vetiveria zizanoides</em>) is a tall, clumping grass native to India. The scent is in the roots, which grow deep and dense. The oil is distilled from those roots.
            </p>

            <p>
              Its fragrance is earthy, woody and smoky, with a damp, green freshness – the smell of soil after rain and cool shade on a hot afternoon. In perfumery it is a base note: deep, long-lasting, grounding. On our carton it appears as <strong>Vetiveria Zizanoides Root Oil</strong>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Cypress: hinoki leaf</h2>

            <p>
              The cypress in Defense is hinoki, the Japanese cypress (<em>Chamaecyparis obtusa</em>), listed on the carton as <strong>Chamaecyparis Obtusa Leaf Oil</strong>. The leaf oil is greener and sharper than the wood oil we use in the <Link href="/journal/hinoki-and-bamboo-scent-notes" className={LINK}>Dry Foam Shampoo</Link>: fresh, resinous, forest-like.
            </p>

            <p>
              It lifts the heavy, earthy vetiver and gives the spray its clean, outdoors character.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Eucalyptus and neem</h2>

            <p>
              <strong>Eucalyptus Globulus Leaf Oil</strong> adds a cool, camphor-fresh edge. <strong>Azadirachta Indica Leaf Extract</strong> – neem, another plant every Indian household knows – completes the formula. Aloe vera and glycerin keep it gentle on the coat.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/vetiver-cypress/img1.webp"
                alt="A woman at the gate with her dog on a lead, ready for a morning walk"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How Defense uses scent</h2>

            <p>
              Defense is a plant-derived tick and flea repellent. It helps deter ticks and fleas through scent: vetiver root oil and cypress oil are plant-derived aromatic compounds that ticks and fleas actively avoid, and neem extract adds a further deterrent layer.
            </p>

            <p>
              What’s out of it: permethrin, synthetic pyrethroids, DEET, fipronil and synthetic pesticides. It is a sensitive-skin, pH-balanced formulation.
            </p>

            <p>
              Just as important is what it is not. Defense is a repellent you apply before a walk, not a medicated treatment. It does not kill or remove ticks already on your dog. If you find one, <Link href="/journal/ticks-fleas-and-the-indian-dog" className={LINK}>remove it carefully</Link>, and for an active tick or flea problem, see your vet. Our guide to <Link href="/journal/natural-tick-repellents-for-dogs" className={LINK}>natural tick repellents</Link> explains how repellents fit into a full tick routine.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How to use it</h2>

            <p>
              Shake well. Hold 20 cm from the coat and apply 6–8 sprays across the back, flanks and base of the tail, avoiding the eyes and mouth. Let it dry completely before you head out, and repeat before each walk in tick-active places: long grass, parks, trails and the monsoon months. It is made for dogs and is not for cats; check with your vet before using it on a puppy.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How it smells</h2>

            <p>
              On the coat, the eucalyptus and cypress come first – cool and green. As it dries, the vetiver settles in: earthy and calm. It is a scent most people find more pleasant than they expect from a tick spray, which makes it easier to use before every single walk.
            </p>

            <p>
              Make it part of the walk: Defense before, the Paw Cleaner after in the <Link href="/products/out-back-duo" className={LINK}>Out & Back Duo</Link>, or the whole sequence with Refreshing Mist in the <Link href="/products/walk-ritual-kit" className={LINK}>Walk Ritual Kit</Link>.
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
