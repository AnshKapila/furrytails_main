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

// Generated from docs/journal-drafts/19-yuzu-white-musk.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'yuzu-and-white-musk-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does yuzu smell like?",
    a: "Bright and sparkling, somewhere between grapefruit, mandarin and lime, with a soft floral lift."
  },
  {
    q: "What is ambrette seed musk?",
    a: "A plant-based musk from the seeds of Abelmoschus moschatus, a hibiscus relative grown in India. It smells soft, warm and slightly fruity."
  },
  {
    q: "Is Refreshing Mist a long-lasting dog perfume?",
    a: "The yuzu opens bright and lifts first; the ambrette seed musk is warm and skin-close and lingers long after."
  },
  {
    q: "How many sprays of dog perfume should I use?",
    a: "3–5 sprays from 25 cm over the back and flanks. Let it settle; don’t rub it in."
  },
  {
    q: "Can I use Refreshing Mist on my cat?",
    a: "No. It is formulated for dogs only."
  },
  {
    q: "Can I use dog perfume every day?",
    a: "Yes. Refreshing Mist is a leave-on, IFRA-compliant formula made for daily use. Avoid the eyes and mouth, and stop if irritation occurs."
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
              Yuzu & White Musk: A Dog Perfume That Stays Light
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Bright on contact, warm when it settles. A fragrance for the moments you want your dog close.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_50%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              Refreshing Mist is the only product in our range that exists purely for the pleasure of scent. It is a light coat fragrance for dogs – a dog perfume, if you like – for the moments that matter: before guests arrive, before a car ride, before the evening cuddle on the sofa. Its two notes are yuzu and white musk.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is yuzu?</h2>

            <p>
              Yuzu (<em>Citrus junos</em>) is a small, knobbly citrus fruit from East Asia, grown widely in Japan. It is rarely eaten like an orange; its juice and zest are prized for their aroma, which sits somewhere between grapefruit, mandarin and lime, with a floral lift no other citrus quite has.
            </p>

            <p>
              In a fragrance, yuzu is the note you smell first. It opens bright and sparkling the moment the mist touches the coat.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is “white musk”?</h2>

            <p>
              Musk was once taken from animals. Modern perfumery has long since moved away from that. Our musk comes from <strong>ambrette seed</strong>, the seed of <em>Abelmoschus moschatus</em>, a plant in the hibiscus family that is cultivated in India. Its seeds carry a soft, warm, slightly fruity musk scent.
            </p>

            <p>
              “White musk” describes the effect: clean, soft and skin-close, like warm laundry or the inside of a jumper. It is the part of the scent that lingers long after the yuzu has lifted.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/yuzu-white-musk/img1.webp"
                alt="A woman on the sofa hugging her golden retriever, her face buried in its neck"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why light matters in a dog perfume</h2>

            <p>
              A dog’s sense of smell is many times more sensitive than ours. A heavy perfume that you find pleasant across a room is something your dog lives inside all day. So Refreshing Mist is built to be light:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>A water base, not alcohol.</strong> It carries the fragrance through the coat and evaporates clean. What’s out of it: alcohol in harmful concentrations, synthetic fragrance, synthetic preservatives, parabens and heavy fragrance allergens.</li>
              <li><strong>IFRA-compliant</strong> and made for daily use, as a leave-on formula.</li>
              <li><strong>Panthenol, betaine and aloe vera</strong> sit alongside the scent, so the mist is kind to the coat.</li>
            </ul>

            <p>
              The goal is a scent you notice when your face is in your dog’s neck – present enough to be noticed, light enough to layer.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How to use it</h2>

            <p>
              Hold the bottle 25 cm from the coat and apply 3–5 sprays over the back and flanks. Let it settle naturally; don’t rub it in. It dries into the coat within seconds. Avoid the eyes and mouth. It is formulated for dogs and is not suitable for cats.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">A fragrance, not a fix</h2>

            <p>
              A mist freshens a clean coat. It will not fix the cause of a smell that keeps coming back – a damp undercoat, ears, skin or teeth. If your dog smells soon after a bath, read <Link href="/journal/why-your-dog-still-smells-after-a-bath" className={LINK}>why your dog still smells after a bath</Link> first. For a coat that is stale between baths, the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> cleans before you scent.
            </p>

            <p>
              Wondering whether a dog perfume is a good idea at all? We cover that in <Link href="/journal/is-dog-perfume-safe" className={LINK}>is dog perfume safe?</Link>
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Where it fits</h2>

            <p>
              After a walk, it finishes the <Link href="/products/after-walk-duo-paw-cleaner-refreshing-mist" className={LINK}>After-Walk Duo</Link> with the Paw Cleaner. Before a walk, pair it with Defense in the <Link href="/products/fresh-walk-duo" className={LINK}>Fresh Walk Duo</Link>. Between baths, it follows the Dry Foam Shampoo in the <Link href="/products/between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist" className={LINK}>Between-Baths Duo</Link>.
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
