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

// Generated from docs/journal-drafts/28-is-dog-perfume-safe.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'is-dog-perfume-safe';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Is dog perfume safe?",
    a: "A perfume made for dogs, used lightly on a clean coat and away from the face, is generally fine for most dogs. Stop if you see irritation, and talk to your vet if your dog has sensitive skin."
  },
  {
    q: "Can I use human perfume on my dog?",
    a: "It is not a good idea. Human perfumes are often high in alcohol and made to project strongly, which can irritate a dog’s skin and overwhelm its sense of smell."
  },
  {
    q: "How long does dog perfume last?",
    a: "It depends on the formula. A light, water-based mist lifts quickly at first and leaves a soft scent that lingers on the coat."
  },
  {
    q: "Is dog perfume safe for cats?",
    a: "Not necessarily. Many dog perfumes, including Refreshing Mist, are formulated for dogs only. Check the label."
  },
  {
    q: "Does dog perfume get rid of dog smell?",
    a: "No. A fragrance freshens a clean coat; it does not fix the cause of a persistent smell. Find and fix the source first."
  },
  {
    q: "How often can I use dog perfume?",
    a: "Refreshing Mist is made for daily use. With any dog perfume, use a few sprays at a time and watch how your dog reacts."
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
              Is Dog Perfume Safe? How to Choose and Use One
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              A little scent can be lovely. A lot of the wrong scent is something your dog has to live inside.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_55%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              Dog perfume sprays are everywhere now, from pet shops to quick-commerce apps. They promise a dog that smells like a spa. So: are they safe, and are they a good idea?
            </p>

            <p>
              The short answer: <strong>a dog perfume made for dogs, used lightly on a clean coat, can be a pleasant finishing touch.</strong> Human perfume is not. And no fragrance should be used to hide a smell that has a cause.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why not just use your own perfume?</h2>

            <p>
              Human perfumes are made for human skin. Many are <strong>alcohol-based</strong> at high concentrations, which can dry and irritate a dog’s skin, and they are built to project strongly – to be noticed across a room. Dogs also lick and groom their coats, and what is on the fur ends up in the mouth.
            </p>

            <p>
              Then there is the nose. A dog’s sense of smell is many times more sensitive than ours. A fragrance you find pleasant in a light spritz can be overwhelming to an animal who has to wear it.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/dog-perfume/img1.webp"
                alt="A beagle sniffing the air beside a sunny window"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">What to look for in a dog perfume</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Made for dogs.</strong> Check the label says so, and check whether it is suitable for cats – many are not.</li>
              <li><strong>A water base rather than a high-alcohol base.</strong> Look for “alcohol-free” or alcohol only in low, safe concentrations.</li>
              <li><strong>IFRA compliance.</strong> IFRA standards restrict or limit certain fragrance materials by product type.</li>
              <li><strong>Fewer harsh extras.</strong> Parabens, synthetic preservatives and heavy fragrance allergens are worth avoiding.</li>
              <li><strong>A full ingredient list.</strong> If a brand won’t tell you what is in it, put it back. Our guide to <Link href="/journal/reading-the-inci-list" className={LINK}>reading an INCI list</Link> helps.</li>
              <li><strong>A light scent.</strong> “Long-lasting” should mean it lingers softly, not that it is loud.</li>
            </ul>

            <p>
              Want named options? We compared ten sprays sold in India, with sizes and price per 100 ml, in <Link href="/journal/best-dog-deodorant-spray-in-india" className={LINK}>the best dog deodorant spray in India</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How to use a dog perfume properly</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Start with a clean, dry coat.</strong> Scent on a dirty coat just mixes with the smell.</li>
              <li><strong>Spray from a distance</strong> – about 25 cm – over the back and flanks.</li>
              <li><strong>Avoid the face, eyes, nose, mouth and genitals.</strong></li>
              <li><strong>Use a few sprays, not a soaking.</strong> Let it settle; don’t rub it in.</li>
              <li><strong>Watch your dog.</strong> Sneezing, pawing at the face, rubbing against furniture or avoiding you afterwards suggests the scent is too much.</li>
              <li><strong>Stop if there is irritation</strong> – redness, scratching or a rash – and talk to your vet.</li>
            </ol>

            <h2 className="text-3xl font-display mt-16 mb-6">A fragrance is not a fix</h2>

            <p>
              If your dog smells bad again soon after a bath, a perfume will only cover it for a while. Persistent odour usually has a source: a damp undercoat, ears, teeth, anal glands, skin or a bed that needs washing. <Link href="/journal/why-your-dog-still-smells-after-a-bath" className={LINK}>Why your dog still smells after a bath</Link> walks through what to check, and <Link href="/journal/how-to-get-rid-of-dog-smell-in-house" className={LINK}>getting rid of dog smell in the house</Link> covers the home side.
            </p>

            <p>
              For a coat that has simply gone a little stale between baths, clean it first: a waterless <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> absorbs surface oils and neutralises odour without a full bath. Then add a scent if you want one.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How we made Refreshing Mist</h2>

            <p>
              Our <Link href="/products/refreshing-mist" className={LINK}>Refreshing Mist</Link> is a dog perfume built around those rules. It is a light, water-based, leave-on mist, IFRA-compliant and made for daily use. What’s out of it: synthetic fragrance, alcohol in harmful concentrations, synthetic preservatives, parabens and heavy fragrance allergens. Panthenol, betaine and aloe vera sit alongside the scent.
            </p>

            <p>
              The fragrance is yuzu and ambrette seed musk – bright citrus on contact, warm and skin-close as it settles. <Link href="/journal/yuzu-and-white-musk-scent-notes" className={LINK}>The story of the scent</Link> explains each note. Hold it 25 cm from the coat, apply 3–5 sprays over the back and flanks and let it settle. It is for dogs only, not cats.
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
