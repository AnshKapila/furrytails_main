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

// Generated from docs/journal-drafts/25-puppy-first-bath.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'puppy-first-bath-and-grooming-basics';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "When can puppies take their first bath?",
    a: "Ask your vet. Many vets suggest waiting until a puppy is at least about eight weeks old and has settled into its new home. Spot-clean until then."
  },
  {
    q: "How do I bathe a puppy for the first time?",
    a: "Prepare everything first, use a few centimetres of lukewarm water, wet slowly from the neck back, use a small amount of a gentle, pH-balanced shampoo, rinse thoroughly and dry completely in a warm room."
  },
  {
    q: "Can I use baby shampoo on my puppy?",
    a: "No. Human and baby shampoos are made for human skin pH. Use a gentle shampoo made for pets, and check with your vet for very young puppies."
  },
  {
    q: "How often should I bathe my puppy?",
    a: "Only when they are genuinely dirty or smelly, which for most puppies is about once a month. Brushing and spot-cleaning handle the rest."
  },
  {
    q: "How do I clean my puppy without a bath?",
    a: "Wipe dirty areas with a soft cloth and warm water, dry them well, and brush daily. Ask your vet before using a waterless product on a very young puppy."
  },
  {
    q: "Why does my puppy hate baths?",
    a: "Most puppies are unsure of water and slippery surfaces. Use shallow water, a non-slip mat, lots of treats and short, calm sessions, and practise standing in the dry bath before using water."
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
              Your Puppy’s First Bath (and Everything Before It)
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              The first bath is less about getting clean and more about teaching your puppy that water is nothing to fear.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_62%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              A new puppy brings muddy paws, accidents and a smell all their own. It is tempting to plunge them into the tub on day one. Wait a little, and use the time to build the habits that make every future bath easy.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When can puppies take a bath?</h2>

            <p>
              There is no single date that suits every puppy, so <strong>ask your vet at the first check-up</strong>. As a general guide:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>Very young puppies cannot regulate their body temperature well, and a wet puppy chills fast. Most vets suggest waiting until a puppy is at least about <strong>eight weeks old</strong> before a full bath.</li>
              <li>Many owners bring a puppy home at eight to ten weeks. Give them a few days to <strong>settle in</strong> before the first bath; a new home is stressful enough.</li>
              <li>If your puppy has just had vaccinations or is unwell, check with your vet about timing.</li>
            </ul>

            <p>
              Until then, clean only what needs it.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Keeping a puppy clean before the first bath</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Spot-clean</strong> with a soft cloth dipped in warm water, then dry the area well.</li>
              <li><strong>Paws and bottom</strong> get the most mess: wipe them gently and dry between the toes.</li>
              <li><strong>Brush daily</strong> with a soft brush. It removes dust and loose hair, and teaches your puppy that being handled is pleasant.</li>
              <li>For a puppy who smells a little doggy, a waterless foam is gentler than a full bath. Ask your vet before using any product on a very young puppy.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Start grooming habits now</h2>

            <p>
              The best time to teach a dog to enjoy grooming is when they are small enough to lift. A few minutes a day:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Touch the paws</strong>, one at a time, and reward. Future nail trims depend on this.</li>
              <li><strong>Lift the ears</strong> and look inside.</li>
              <li><strong>Open the mouth</strong> gently and touch the teeth.</li>
              <li><strong>Stand them on a towel</strong> on the bathroom floor, with treats, before water is ever involved.</li>
              <li><strong>Run the tap</strong> while they eat a treat nearby, so the sound becomes ordinary.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">How to bathe a puppy for the first time</h2>

            <p>
              <strong>Get ready first.</strong> You cannot leave a wet puppy to fetch a towel. Lay out two towels, the shampoo, a jug, a non-slip mat and treats. Warm the room, and close the door.
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Brush</strong> the coat before it gets wet.</li>
              <li><strong>Use shallow, lukewarm water</strong> – a basin or sink with a few centimetres of water is less frightening than a big tub. Test the temperature on your wrist.</li>
              <li><strong>Wet slowly</strong> with a jug or cupped hand, from the neck back. Avoid the head; you will wipe the face separately with a damp cloth.</li>
              <li><strong>Use a small amount of a gentle shampoo.</strong> Never use human or baby shampoo; a dog’s skin has a different pH from ours. Our <Link href="/journal/can-i-use-human-shampoo-on-my-dog" className={LINK}>guide to human shampoo on dogs</Link> explains why. A mild, sulphate-free, pH-balanced shampoo such as our <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link> is made for sensitive skin – check with your vet before using any shampoo on a young puppy. Lather gently and keep it away from the eyes. Compare options in <Link href="/journal/best-puppy-shampoo-in-india" className={LINK}>the best puppy shampoo in India</Link>.</li>
              <li><strong>Rinse thoroughly</strong>, until the water runs clean. Leftover shampoo is a common cause of itchy skin.</li>
              <li><strong>Talk calmly and treat often.</strong> Keep the whole bath to a few minutes.</li>
            </ol>

            <div className="my-16">
              <Image
                src="/images/journal/puppy-first-bath/img1.webp"
                alt="Gentle hands pouring warm water from a jug over a puppy standing in a shallow basin"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Drying is the most important part</h2>

            <p>
              Puppies lose heat fast. Wrap your puppy straight away and press the water out of the coat. Use a second dry towel, then keep them in a warm, draught-free room until they are completely dry – right down to the skin. If you use a dryer, choose a low, cool or warm setting, keep it moving and well away from the skin, and stop if your puppy is frightened. Our <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>drying guide</Link> has more.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How often should you bathe a puppy?</h2>

            <p>
              Not often. Bathe when your puppy is genuinely dirty or smelly – for most puppies, roughly once a month is plenty. Too many baths strip the natural oils from a puppy’s skin. Between baths, brushing and spot-cleaning do most of the work. Our article on <Link href="/journal/how-often-should-you-bathe-your-dog" className={LINK}>how often to bathe a dog</Link> explains the balance.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to call the vet</h2>

            <p>
              Dry, flaky or red skin, scratching, a rash, a smell from the ears, or a puppy who seems cold, lethargic or unwell after a bath all need your vet.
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
