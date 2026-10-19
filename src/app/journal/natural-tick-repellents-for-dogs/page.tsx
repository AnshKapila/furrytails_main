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

// Generated from docs/journal-drafts/29-natural-tick-repellents.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'natural-tick-repellents-for-dogs';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What is a natural tick repellent for dogs?",
    a: "A product that uses plant-derived ingredients, such as vetiver, cypress and neem, to help make a dog less attractive to ticks. It repels; it does not kill or remove ticks."
  },
  {
    q: "Does neem repel ticks on dogs?",
    a: "Neem extract can add a deterrent layer in a properly formulated product. Use neem in a product made for dogs rather than raw neem oil on the skin."
  },
  {
    q: "Does lemon juice keep ticks off dogs?",
    a: "There is little evidence it works, and acidic juice can sting the skin and eyes. Use a repellent formulated for dogs."
  },
  {
    q: "Can I use vinegar to repel ticks on my dog?",
    a: "It is not recommended. Vinegar can irritate the skin and has little evidence as a tick repellent."
  },
  {
    q: "Is a natural tick spray enough on its own?",
    a: "Talk to your vet. A repellent is one part of a routine that includes daily checks and the prevention your vet recommends for your area."
  },
  {
    q: "How do I prevent ticks on my dog naturally?",
    a: "Use a plant-based repellent before walks, check your dog after every walk, clean the paws, wash bedding often and ask your vet about prevention for your area."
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
              Natural Tick Repellents for Dogs: What Helps, What Doesn’t
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Ticks are a fact of life for Indian dogs. A natural repellent helps, as long as you know what it can and cannot do.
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
              Ask any Indian dog owner about ticks and you will hear a remedy: lemon water, vinegar, neem leaves, camphor, coconut oil. Some are harmless, some are useless and a few can hurt your dog. Here is a clear-eyed look at natural tick repellents and where they fit.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">First, the honest part</h2>

            <p>
              A <strong>repellent</strong> aims to make your dog less attractive to ticks, so fewer climb on. It does not kill ticks already attached, and it does not treat tick-borne illness. In much of India, ticks carry serious diseases, so <strong>talk to your vet about tick prevention</strong> for your dog’s lifestyle and area. A plant-based repellent can be part of that routine, alongside daily checks and whatever your vet recommends.
            </p>

            <p>
              Our earlier guide, <Link href="/journal/ticks-fleas-and-the-indian-dog" className={LINK}>ticks, fleas and the Indian dog</Link>, covers how to spot and remove ticks safely.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Natural ingredients that make sense</h2>

            <p>
              <strong>Vetiver (khus).</strong> Vetiver root oil is a plant-derived aromatic oil that ticks and fleas avoid. It is the heart of our Defense spray, and <Link href="/journal/vetiver-and-cypress-scent-notes" className={LINK}>its story</Link> goes back to the khus screens of Indian summers.
            </p>

            <p>
              <strong>Cypress.</strong> Cypress oil is another plant-derived aromatic that works through scent. Defense uses hinoki cypress leaf oil.
            </p>

            <p>
              <strong>Neem.</strong> Neem has a long history in Indian households. In a properly formulated product, neem extract can add a deterrent layer. Raw neem oil is a different matter (see below).
            </p>

            <p>
              The key is <strong>formulation</strong>: the right materials, at the right levels, in a base made for a dog’s skin and coat.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">DIY remedies to skip</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Lemon or citrus juice sprays.</strong> Acidic juice can sting broken skin and irritate the eyes, and there is little to show it keeps ticks off.</li>
              <li><strong>Vinegar.</strong> Spraying vinegar on a coat can irritate skin and has little evidence behind it as a repellent.</li>
              <li><strong>Concentrated kitchen oils.</strong> Undiluted oils and strong home-mixed blends were not made for a dog’s skin. Use products formulated for dogs.</li>
              <li><strong>Camphor, kerosene or petrol.</strong> Never. These are harmful to dogs.</li>
              <li><strong>Burning, crushing or twisting ticks off.</strong> Remove ticks with fine-tipped tweezers or a tick tool, close to the skin, pulling steadily. Our <Link href="/journal/ticks-fleas-and-the-indian-dog" className={LINK}>tick guide</Link> explains how.</li>
              <li><strong>Raw neem oil on the skin.</strong> Strong and sticky; use neem in a formulated product instead. More in our article on <Link href="/journal/neem-and-coconut-oil-for-dogs" className={LINK}>neem and coconut oil for dogs</Link>.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Build a tick routine</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Ask your vet</strong> what tick prevention suits your dog and area.</li>
              <li><strong>Repel before the walk.</strong> Shake <Link href="/products/anti-tick-flea-spray" className={LINK}>Defense</Link>, hold 20 cm from the coat and apply 6–8 sprays across the back, flanks and base of the tail, avoiding the eyes and mouth. Let it dry completely before you go.</li>
              <li><strong>Check after every walk.</strong> Run your fingers through the coat and look in the warm, hidden places ticks love.</li>
            </ol>

            <div className="my-16">
              <Image
                src="/images/journal/natural-tick-repellents/img1.webp"
                alt="A man parting the fur behind his dog’s ear to check for ticks"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Clean paws</strong> with a no-rinse <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link> and check between the toes.</li>
              <li><strong>Keep the home and garden tidy</strong>: wash bedding often and keep grass short.</li>
              <li><strong>Take extra care in the monsoon</strong> and after walks in long grass, parks and trails.</li>
            </ol>

            <p>
              Make the walk routine easy with the <Link href="/products/out-back-duo" className={LINK}>Out & Back Duo</Link> – Defense before, Paw Cleaner after – or add Refreshing Mist with the <Link href="/products/walk-ritual-kit" className={LINK}>Walk Ritual Kit</Link>. For how natural and fipronil sprays compare, see <Link href="/journal/best-anti-tick-spray-for-dogs-in-india" className={LINK}>the best anti-tick spray for dogs in India</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Where to check for ticks</h2>

            <p>
              Ticks prefer warm, thin-skinned, hidden spots: <strong>inside and behind the ears, around the neck and collar, the armpits, between the toes, the groin and around the tail.</strong> On a long coat, part the fur to see the skin.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <p>
              If you find many ticks, cannot remove one fully, or your dog seems tired, off food, feverish, pale-gummed, or has unusual bleeding or bruising after a tick bite, see your vet promptly. Tick-borne diseases need treatment.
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
