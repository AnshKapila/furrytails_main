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

// Generated from docs/journal-drafts/23-pomeranian-grooming.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'pomeranian-grooming-at-home';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How often should I bathe my Pomeranian?",
    a: "Every three to four weeks for most Poms. Always brush out the coat completely before bathing."
  },
  {
    q: "How often should I brush a Pomeranian?",
    a: "Three or four times a week, line brushing down to the skin, and daily during a shed."
  },
  {
    q: "Should I shave my Pomeranian?",
    a: "No. Shaving a double coat can damage how it regrows, and the coat protects against sun and heat. Ask a groomer for a hygiene tidy instead."
  },
  {
    q: "What is the best shampoo for a Pomeranian?",
    a: "A mild, sulphate-free, pH-balanced dog shampoo that rinses cleanly out of a dense undercoat, with a gentle scent. Never use human shampoo."
  },
  {
    q: "Why is my Pomeranian puppy losing hair?",
    a: "Many Pom puppies go through a scruffy stage as the puppy coat is replaced by the adult coat. Patchy hair loss with itching or sore skin needs a vet."
  },
  {
    q: "How do I make my Pomeranian fluffy?",
    a: "Dry the coat thoroughly after baths with a cool dryer while brushing outward from the skin, and line brush regularly so the undercoat stays free of mats."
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
              Pomeranian Grooming at Home: Brushing, Bathing and Drying a Puffball
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              The fluff is the point. Keeping it fluffy is the work.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_45%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              Pomeranians are tiny dogs with enormous coats. That signature puffball look comes from a dense double coat that stands away from the body – beautiful, and prone to matting from the inside if it is only brushed on the surface.
            </p>

            <p>
              Here is how to keep a Pom’s coat healthy at home.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Understanding the Pomeranian coat</h2>

            <p>
              Poms have a <strong>double coat</strong>: a long, straight outer coat and a thick, soft, fluffy undercoat that holds the outer coat up. They shed moderately all year and more heavily once or twice a year. Puppies go through the “puppy uglies” – a scruffy stage, usually somewhere between four and ten months, as the puppy coat is replaced by the adult one.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Line brushing: the Pom technique</h2>

            <p>
              Surface brushing leaves mats hidden underneath. Line brushing reaches the skin:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li>Lightly mist the coat with water – never brush a completely dry coat, which causes breakage.</li>
              <li>With one hand, hold the coat up and part a line down to the skin.</li>
              <li>Brush the hair below the line down and out, from the skin outward, with a pin brush or slicker.</li>
              <li>Move the line up a little at a time, working around the body.</li>
              <li>Finish with a metal comb. If it glides through to the skin everywhere, you are done.</li>
            </ol>

            <p>
              Do this <strong>three or four times a week</strong>, and daily during a shed. Watch the friction spots: behind the ears, under the collar, the armpits and the “trousers” on the back legs.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Never shave a Pomeranian</h2>

            <p>
              Shaving a Pom’s double coat can damage how it regrows; some coats grow back patchy or not at all. The coat also protects against sun and heat. A groomer can tidy the feet, ears and rear for hygiene, but leave the coat its length.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How often should you bathe a Pomeranian?</h2>

            <p>
              Every three to four weeks is plenty for most Poms. Always brush out completely first – water tightens mats. Use a mild, sulphate-free, pH-balanced dog shampoo; small dogs live close to your face, so a soft scent like our <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo – Violet Leaf & Muslin</Link> suits them. Work the lather down to the skin, keep it away from the eyes, and rinse thoroughly: shampoo left in a dense undercoat can irritate the skin.
            </p>

            <p>
              Between baths, the waterless <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> refreshes a stale coat in a minute.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/pomeranian/img1.webp"
                alt="A small white Pomeranian being dried with a soft towel on a bathroom counter"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Drying a Pom properly</h2>

            <p>
              A Pomeranian’s undercoat holds water, and a damp coat left to air-dry can mat and smell. Squeeze water out with a towel, then blow-dry on a cool or low setting while brushing outward from the skin. This is also what gives a Pom its volume. Small dogs chill quickly, so keep the room warm and the session calm. See <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>how to dry a dog after a bath</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Eyes, teeth, ears and paws</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Eyes:</strong> wipe tear stains gently with a soft, damp cloth.</li>
              <li><strong>Teeth:</strong> small breeds are prone to dental problems; ask your vet about a brushing routine.</li>
              <li><strong>Ears:</strong> check weekly and wipe the visible outer ear only. See <Link href="/journal/how-to-clean-dog-ears-at-home" className={LINK}>how to clean your dog’s ears</Link>.</li>
              <li><strong>Paws:</strong> trim the fur between the pads and clean paws after walks with a no-rinse <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link>.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">A simple Pomeranian routine</h2>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium">How often</th>
                    <th className="py-3 pr-4 font-medium">What</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">After every walk</td>
                    <td className="py-3 pr-4 align-top">Clean paws</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">3–4 times a week (daily when shedding)</td>
                    <td className="py-3 pr-4 align-top">Line brush to the skin, then comb</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Weekly</td>
                    <td className="py-3 pr-4 align-top">Ears, eyes, nails</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Between baths</td>
                    <td className="py-3 pr-4 align-top">Dry foam for a stale coat</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Every 3–4 weeks</td>
                    <td className="py-3 pr-4 align-top">Bath after a full brush-out; blow-dry while brushing</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <p>
              Thinning or bald patches (beyond the puppy coat change), flaky or red skin, scratching or a smell that returns soon after a bath all need a vet.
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
