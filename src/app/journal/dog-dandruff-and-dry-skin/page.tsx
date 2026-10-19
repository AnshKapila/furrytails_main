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

// Generated from docs/journal-drafts/26-dog-dandruff.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'dog-dandruff-and-dry-skin';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Why does my dog have dandruff?",
    a: "Common causes include bathing too often, harsh or human shampoo, poor rinsing, dry weather and not enough brushing. Parasites, allergies, infections and other conditions can also cause flakes and need a vet."
  },
  {
    q: "What is walking dandruff?",
    a: "It is a common name for a mite infestation in which flakes appear to move. It needs diagnosis and treatment from a vet."
  },
  {
    q: "Can I use human dandruff shampoo on my dog?",
    a: "No. Human shampoos are made for human skin pH and can make a dog’s skin worse. See your vet for flakes that need treatment."
  },
  {
    q: "How often should I bathe a dog with dry skin?",
    a: "Less often, with a mild, pH-balanced dog shampoo and lukewarm water, and rinse thoroughly. Ask your vet for a dog with a skin condition."
  },
  {
    q: "Does brushing help dog dandruff?",
    a: "Yes, for everyday dry skin. Brushing spreads the skin’s natural oils and removes loose flakes before they build up."
  },
  {
    q: "When should I take my dog to the vet for dandruff?",
    a: "If there is itching, redness, scabs, hair loss, a strong smell, flakes that move, or no improvement after a few weeks of gentler grooming."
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
              Dog Dandruff and Dry Skin: What Grooming Can Fix, and What It Can’t
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Flakes in a dark coat are hard to miss. The cause is often in the bath – but not always.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_75%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              You notice it on a black dog first: little white flakes scattered through the coat, or on the sofa where your dog sleeps. Dog dandruff is common. Sometimes it is simply dry skin from how and how often your dog is washed. Sometimes it is a sign of something that needs a vet.
            </p>

            <p>
              This guide covers both, with one clear rule: <strong>grooming can support healthy skin, but it does not treat skin conditions.</strong> If you are unsure, ask your vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is dog dandruff?</h2>

            <p>
              Skin constantly renews itself and sheds old cells. Normally you never see them. Dandruff is when those cells shed in visible flakes, often with dry, tight skin underneath – or, in some dogs, with greasy, smelly skin instead.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Common, everyday causes</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Washing too often.</strong> Frequent bathing strips the oils that keep skin supple. See <Link href="/journal/how-often-should-you-bathe-your-dog" className={LINK}>how often to bathe a dog</Link>.</li>
              <li><strong>Harsh shampoo.</strong> Sulphate-heavy shampoos, and human shampoos made for a different skin pH, can leave skin dry. Our guide to <Link href="/journal/can-i-use-human-shampoo-on-my-dog" className={LINK}>human shampoo on dogs</Link> explains why.</li>
              <li><strong>Shampoo left in the coat.</strong> Poor rinsing is one of the most common causes of itchy, flaky skin, especially in thick coats.</li>
              <li><strong>Dry weather and heating.</strong> North Indian winters, air conditioning and heaters all dry the air. Our <Link href="/journal/winter-dog-care-india" className={LINK}>winter dog care guide</Link> covers this.</li>
              <li><strong>Not enough brushing.</strong> Brushing spreads the skin’s natural oils and lifts dead skin away.</li>
              <li><strong>Diet.</strong> Skin reflects what goes in. Talk to your vet before changing food or adding supplements.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Causes that need a vet</h2>

            <p>
              Flakes can also come with conditions grooming cannot fix: parasites (including mites sometimes called “walking dandruff”, where the flakes seem to move), allergies, fungal or bacterial infection, hormonal conditions and more. <strong>See your vet if you notice:</strong>
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>itching, scratching or licking that doesn’t stop</li>
              <li>red, inflamed, scabby or broken skin</li>
              <li>hair loss in patches</li>
              <li>greasy skin with a strong smell</li>
              <li>flakes that seem to move</li>
              <li>a sudden change, or flakes in a puppy or older dog</li>
            </ul>

            <p>
              Never treat these at home with a “dandruff shampoo” for humans. A vet can find the cause and prescribe the right treatment.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Grooming habits that help everyday dry skin</h2>

            <p>
              <strong>Brush regularly.</strong> A few times a week (more for long coats) with a brush suited to the coat. It distributes natural oils and removes flakes before they build up.
            </p>

            <p>
              <strong>Bathe less, and bathe gently.</strong> Bathe when your dog genuinely needs it, using a mild, sulphate-free, pH-balanced shampoo made for dogs. Our <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link> is cleansed with amino acid-derived surfactants and made for sensitive skin, with colloidal oatmeal, aloe vera and vegetable glycerin, and a guar conditioner with camellia oil and vitamin E. It is a gentle daily shampoo, not a medicated or anti-dandruff treatment.
            </p>

            <p>
              <strong>Use lukewarm water, not hot.</strong> Hot water dries skin, for dogs as for us.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/dandruff/img1.webp"
                alt="A woman rinsing a brown dog thoroughly with a handheld shower in a bright bathroom"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <p>
              <strong>Rinse for longer than you think.</strong> Keep rinsing until the water runs completely clear and the coat no longer feels slippery, especially in the undercoat, armpits and belly.
            </p>

            <p>
              <strong>Dry thoroughly, gently.</strong> Press water out with a towel rather than rubbing hard, and keep dryer settings cool or low. See <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>how to dry a dog after a bath</Link>.
            </p>

            <p>
              <strong>Freshen without washing.</strong> For a coat that smells stale between baths, a waterless <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> refreshes it without a full wash.
            </p>

            <p>
              <strong>Keep water bowls full</strong> and, in very dry winters, avoid parking your dog beside a heater.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to expect improvement</h2>

            <p>
              If the cause is simply over-washing or poor rinsing, you may notice fewer flakes over a few weeks of gentler habits. If nothing changes, or anything gets worse, see your vet.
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
