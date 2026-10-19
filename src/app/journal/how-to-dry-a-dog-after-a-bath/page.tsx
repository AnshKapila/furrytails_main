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

// Generated from docs/journal-drafts/30-how-to-dry-a-dog.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'how-to-dry-a-dog-after-a-bath';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How do I dry my dog after a bath quickly?",
    a: "Squeeze water from the coat, let your dog shake, press-dry with absorbent towels, then use a pet dryer on a cool or low setting while brushing."
  },
  {
    q: "Can I use a human hair dryer on my dog?",
    a: "Only on the coolest or lowest setting, held well away from the skin and kept moving. Human dryers can get hot enough to burn. A pet dryer is safer."
  },
  {
    q: "How do I dry my dog without a hair dryer?",
    a: "Use two or three absorbent towels, keep your dog in a warm, draught-free room, brush while the coat dries and bathe early in the day."
  },
  {
    q: "Why does my dog smell after drying?",
    a: "Often because the undercoat is still damp against the skin. Dry right down to the skin. A smell that persists needs a closer look."
  },
  {
    q: "Should I let my dog air-dry?",
    a: "Short-coated dogs in a warm room may be fine. Thick, double or long coats air-dry slowly and can smell or mat, so dry them fully."
  },
  {
    q: "How do I dry my dog’s ears after a bath?",
    a: "Gently wipe the inside of the ear flap and the ear opening with a soft, dry cloth. Never push anything into the ear canal."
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
              How to Dry a Dog After a Bath (the Step Everyone Rushes)
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              The shampoo gets the credit. The drying decides how your dog smells tomorrow.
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
              Most of us put effort into the bath and then rush the drying – a quick rub with a towel and the dog is off, shaking water on the sofa. But a coat that stays damp against the skin is where trouble begins: the familiar wet-dog smell, matting, and in humid weather, irritated skin. <strong>Dry means dry to the skin</strong>, not just dry on top.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why drying matters</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Smell.</strong> Damp fur held against warm skin is a perfect home for the yeast and bacteria behind wet-dog odour. It is one of the top reasons <Link href="/journal/why-your-dog-still-smells-after-a-bath" className={LINK}>dogs still smell after a bath</Link>.</li>
              <li><strong>Skin.</strong> Constantly damp skin, especially under a thick undercoat, can become irritated.</li>
              <li><strong>Coat.</strong> Long and double coats tangle and mat as they air-dry.</li>
              <li><strong>Comfort.</strong> A wet dog in an air-conditioned room or a winter flat gets cold quickly.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Step 1: Squeeze before you rub</h2>

            <p>
              Before you lift your dog out, run your hands down the coat to squeeze out as much water as you can, then let them <strong>shake</strong> – it removes a surprising amount.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Step 2: Towel-dry with pressure, not friction</h2>

            <p>
              Use a large, absorbent towel; microfibre works well. <strong>Press and squeeze</strong> the towel into the coat, section by section, rather than rubbing hard in circles, which tangles long hair and roughens the coat. Use a second dry towel when the first is soaked.
            </p>

            <p>
              Do the <strong>legs, belly, armpits and between the toes</strong> – places that stay wet longest.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Step 3: Ears and face</h2>

            <p>
              Gently wipe the inside of the ear flap and the opening of the ear with a dry, soft cloth. Never push anything into the canal. Wipe the face and the folds around the eyes and mouth. Our <Link href="/journal/how-to-clean-dog-ears-at-home" className={LINK}>ear cleaning guide</Link> explains why water in the ear causes trouble.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Step 4: Finish with a dryer (if your dog is happy with it)</h2>

            <p>
              For double-coated and long-coated dogs, a towel alone rarely gets the undercoat dry.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/how-to-dry-a-dog/img1.webp"
                alt="A woman holding a dryer well away from her golden dog’s coat"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>A pet dryer is best</strong>; it is designed for dogs and has cooler settings.</li>
              <li><strong>If you use a human hair dryer,</strong> keep it on the <strong>coolest or lowest heat</strong>, hold it <strong>well away from the skin</strong> and keep it moving. Human dryers can get hot enough to burn.</li>
              <li><strong>Brush as you dry</strong>, lifting the coat so air reaches the skin.</li>
              <li><strong>Avoid the face and ears</strong>, and never leave a dryer pointed at your dog.</li>
              <li><strong>Go slowly with nervous dogs.</strong> Start with the dryer off, then on low at a distance, with treats.</li>
            </ul>

            <p>
              <strong>Check:</strong> part the coat in a few places. If the skin feels cool and damp, keep going.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Drying a dog without a hair dryer</h2>

            <p>
              No dryer, or a dog who hates it? You can still get there:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>Use <strong>two or three absorbent towels</strong>, changing as each gets wet.</li>
              <li>Keep your dog in a <strong>warm, draught-free room</strong> until fully dry.</li>
              <li><strong>Brush regularly</strong> while the coat dries, so air can circulate and mats don’t form.</li>
              <li><strong>Bathe in the morning</strong> on a dry day so there is time to dry before night.</li>
              <li>In the monsoon, run a fan in the room (not pointed at the dog) to help the air move. <Link href="/journal/the-monsoon-ritual" className={LINK}>The monsoon ritual</Link> has more wet-season tips.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Breed notes</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Labradors, Golden Retrievers, German Shepherds:</strong> dense undercoats hold water for hours. Use a dryer if you can. See our <Link href="/journal/labrador-grooming-at-home" className={LINK}>Labrador</Link> and <Link href="/journal/german-shepherd-grooming-at-home" className={LINK}>German Shepherd</Link> guides.</li>
              <li><strong>Pomeranians, Shih Tzus:</strong> dry while brushing outward from the skin, which prevents mats and gives volume.</li>
              <li><strong>Short-coated dogs:</strong> a good towel-dry is often enough; dry the belly and paws well.</li>
              <li><strong>Puppies:</strong> keep them warm and dry them completely. See <Link href="/journal/puppy-first-bath-and-grooming-basics" className={LINK}>your puppy’s first bath</Link>.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Make drying easier from the start</h2>

            <p>
              A shampoo that rinses cleanly helps the coat dry faster and cleaner. Our <Link href="/products/gentle-daily-shampoo-fig-neroli" className={LINK}>Gentle Daily Shampoo</Link> is a low-lather, sulphate-free formula that rinses out well. And not every freshen-up needs water: on days your dog just smells a bit stale, the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> cleans without wetting the coat at all.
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
