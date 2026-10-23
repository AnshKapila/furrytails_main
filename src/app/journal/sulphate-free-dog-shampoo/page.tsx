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

// Generated from docs/journal-drafts/51-sulphate-free-dog-shampoo.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'sulphate-free-dog-shampoo';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does sulphate-free dog shampoo mean?",
    a: "It means the shampoo doesn’t contain sulphate cleansers such as sodium lauryl sulphate (SLS), sodium laureth sulphate (SLES) or ammonium lauryl sulphate. It cleans with milder surfactants instead, so it usually lathers less."
  },
  {
    q: "Are sulphates bad for dogs?",
    a: "Not automatically, but strong cleansers like SLS can strip more of the skin’s natural oils than a regular bath needs to. Because a dog’s skin is thinner than ours and its pH is different, a milder cleanser is a sensible choice for regular bathing."
  },
  {
    q: "Is sulfate the same as sulphate?",
    a: "Yes. “Sulfate” is the US spelling and “sulphate” the British and Indian spelling. Ingredient lists use the international INCI spelling, “sulfate”."
  },
  {
    q: "Why doesn’t my sulphate-free dog shampoo foam much?",
    a: "Milder cleansers make a thinner lather, and foam isn’t what cleans. Wet the coat to the skin, do a first pass to lift dirt and oil, then a second pass, which will lather more. Rinse until the water runs clear."
  },
  {
    q: "Is sulphate-free shampoo always gentler?",
    a: "No. Some sulphate-free shampoos use other strong cleansers or heavy fragrance. Check the whole ingredient list, the pH and the fragrance, not just the “sulphate-free” claim."
  },
  {
    q: "Is Furrytail Gentle Daily Shampoo sulphate-free?",
    a: "Yes. Sulphates are on its Nothing List, with parabens, MIT, synthetic preservatives and synthetic fragrance. It is cleansed with amino acids, preserved with probiotics, pH-balanced and made for dogs and cats."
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
              Sulphate-Free Dog Shampoo: Does It Matter?
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Lots of lather looks clean. It isn’t the same as a gentle bath.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_40%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />

          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              <strong>A sulphate-free dog shampoo cleans without sulphates such as sodium lauryl sulphate (SLS) or sodium laureth sulphate (SLES), the strong, high-foaming cleansers found in many shampoos.</strong> For most dogs a milder cleanser is a sensible choice, because a dog’s skin is thinner than ours and its pH is different. But “sulphate-free” alone doesn’t make a shampoo gentle: what matters is the whole cleansing system, the pH and the fragrance. Here’s what to look for.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What are sulphates in shampoo?</h2>

            <p>
              Sulphates are <strong>surfactants</strong>: cleansers that let water lift oil and dirt away. The ones you’ll most often see on a label are:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Sodium lauryl sulphate (SLS)</strong></li>
              <li><strong>Sodium laureth sulphate (SLES)</strong></li>
              <li><strong>Ammonium lauryl sulphate (ALS)</strong></li>
            </ul>

            <p>
              They are cheap, effective and they foam a lot, which is why they’re common in shampoos for people and pets. In the US the spelling is “sulfate”; it’s the same thing.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Are sulphates bad for dogs?</h2>

            <p>
              Not automatically. Whether a cleanser irritates depends on which one it is, how much is used and how long it stays on the skin. But strong cleansers can take more of the skin’s natural oils with them than a regular bath needs to. <strong>SLS is so reliably irritating to skin that dermatology researchers use it on purpose</strong> to test irritation in studies of human skin.
            </p>

            <p>
              Dogs make the case for a milder cleanser stronger:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>A dog’s outer skin layer is thinner than ours.</strong></li>
              <li><strong>Canine skin has a higher, less acidic pH</strong> than human skin, and it varies more between dogs.</li>
              <li><strong>A coat holds water and shampoo against the skin</strong>, so a cleanser stays in contact longer.</li>
            </ul>

            <p>
              That’s why a shampoo that suits people can still be the wrong match for a dog. More in <Link href="/journal/can-i-use-human-shampoo-on-my-dog" className={LINK}>can I use human shampoo on my dog?</Link>
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Is a sulphate-free shampoo always gentler?</h2>

            <p>
              No. Some sulphate-free shampoos replace sulphates with other strong, high-foaming cleansers, and a sulphate-free label can still carry a heavy synthetic fragrance or a preservative you’d rather avoid. “Sulphate-free” tells you what one ingredient isn’t. It doesn’t tell you what the rest of the formula is.
            </p>

            <p>
              A gentle dog shampoo usually has all of these:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>a mild cleansing system</strong>, such as amino acid-derived surfactants or glucosides</li>
              <li><strong>a pH balanced for pets</strong>, not for people</li>
              <li><strong>light or no added fragrance</strong>, kept within IFRA guidelines if there is one</li>
              <li><strong>a clear preservative</strong>, named on the label</li>
              <li><strong>a full ingredient list</strong>, so you can check all of the above</li>
            </ul>

            <p>
              Our guide to <Link href="/journal/how-to-choose-a-dog-shampoo" className={LINK}>choosing a dog shampoo</Link> goes through each one.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/sulphate-free-dog-shampoo/img1.webp"
                alt="Two bowls side by side, one full of thick foam and one with a thin, gentle lather"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How do I know if a dog shampoo has sulphates?</h2>

            <p>
              Turn the bottle round and read the ingredient list (the INCI). Look for <strong>sodium lauryl sulfate</strong>, <strong>sodium laureth sulfate</strong> or <strong>ammonium lauryl sulfate</strong>, usually near the top, straight after water. If the front says “sulphate-free”, none of these should appear. Our guide to <Link href="/journal/reading-the-inci-list" className={LINK}>reading an INCI list</Link> shows how to read the rest.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why does sulphate-free shampoo lather less?</h2>

            <p>
              Because the cleansers are milder. A sulphate-free shampoo makes a thinner, softer lather, and that’s normal: foam is not what cleans the coat. The trick is <strong>two passes</strong>:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Wet the coat right down to the skin.</strong> A dense coat can take longer than you expect.</li>
              <li><strong>First pass:</strong> work a small amount in and rinse. This lifts most of the dirt and oil.</li>
              <li><strong>Second pass:</strong> lather again. It foams more now, because there’s less oil fighting it.</li>
              <li><strong>Rinse thoroughly</strong>, until the water runs clear and no slippery residue is left.</li>
            </ol>

            <p>
              Our step-by-step <Link href="/journal/how-to-bathe-a-dog-at-home" className={LINK}>how to bathe a dog at home</Link> covers the whole bath.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Can I use sulphate-free shampoo on my dog?</h2>

            <p>
              Use a sulphate-free shampoo <strong>made for dogs</strong>. A sulphate-free shampoo made for people is still pH-balanced for human skin and often heavily perfumed, so it isn’t the right match. If your dog has itchy, red, flaky or broken skin, see your vet: a shampoo, sulphate-free or not, is not a treatment.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Is sulphate-free shampoo good for cats too?</h2>

            <p>
              A milder cleanser suits cats for the same reasons, and cats groom off whatever isn’t rinsed away. Only use a shampoo whose label says it is made for cats. Our guide <Link href="/journal/can-i-use-dog-shampoo-on-my-cat" className={LINK}>can I use dog shampoo on my cat?</Link> explains why that matters.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Is Furrytail shampoo sulphate-free?</h2>

            <p>
              Yes. <strong>Sulphates</strong> are first on the <Link href="/journal/the-nothing-list" className={LINK}>Nothing List</Link> printed on every <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link> carton, along with parabens, MIT, synthetic preservatives and synthetic fragrance. It is <strong>cleansed with amino acids</strong>, <strong>preserved with probiotics</strong>, pH-balanced and made for sensitive skin, for dogs and cats. Expect less foam and use two passes. It comes in three scents: <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Santal & White Tea</Link>, <Link href="/products/gentle-daily-shampoo-fig-neroli" className={LINK}>Fig & Neroli</Link> and <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Violet Leaf & Muslin</Link>. If irritation occurs, stop using it and see your vet.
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
