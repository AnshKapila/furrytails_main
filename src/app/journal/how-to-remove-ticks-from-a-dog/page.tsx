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

// Generated from docs/journal-drafts/44-how-to-remove-ticks-from-a-dog.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'how-to-remove-ticks-from-a-dog';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How do I remove ticks from my dog at home?",
    a: "Grip the tick close to the skin with fine-tipped tweezers or a tick hook and pull straight out with steady pressure. Don’t twist, squeeze or burn it. Clean the bite, dispose of the tick in alcohol and wash your hands."
  },
  {
    q: "What if the tick’s head is left in my dog’s skin?",
    a: "Don’t dig for it. Clean the area and leave it; it usually works its way out within a few days. See a vet if the spot becomes red, swollen or infected."
  },
  {
    q: "How do I remove ticks from my dog’s ears?",
    a: "Ticks on the outer ear flap can be removed with tweezers or a tick hook. Ticks deep in the ear canal need a vet."
  },
  {
    q: "How do I get rid of ticks on my dog permanently?",
    a: "There is no permanent fix, because dogs keep meeting new ticks. Use a vet-recommended preventive, a repellent before walks, a tick check after every walk, and treat your home."
  },
  {
    q: "How do I get rid of ticks in my house?",
    a: "Wash bedding in hot water weekly, vacuum along skirting boards, furniture and corners, seal cracks, and use a pet-safe home spray or professional pest control for heavy infestations. Treat all pets at the same time."
  },
  {
    q: "Can I remove ticks with my fingers?",
    a: "It’s better not to. Squeezing the body can push infection into your dog, and ticks can carry infections that affect people. Use a tool and wear gloves."
  },
  {
    q: "Can dog ticks bite humans?",
    a: "Yes, dog ticks can bite people. Wear gloves when removing ticks, and check yourself after handling a dog with many ticks."
  },
  {
    q: "What are the signs of tick fever in dogs?",
    a: "Fever, low energy, loss of appetite, pale gums, bleeding from the nose or dark urine in the days or weeks after a tick bite. See your vet quickly."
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
              How to Remove Ticks From a Dog at Home (and Keep Them Out of Your House)
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Pull a tick out the wrong way and you can leave half of it behind. Here’s how to do it right, and how to stop the next one.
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
              To remove a tick from a dog at home, <strong>grip it as close to the skin as possible with fine-tipped tweezers or a tick hook, and pull straight out with steady, even pressure</strong>. Don’t twist, squeeze, burn or smother it. Then clean the bite, wash your hands, and keep an eye on your dog for the next few weeks. If your dog has many ticks, ticks in the ears, or seems unwell, see your vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What you need</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>A tick remover</strong>: a tick hook or tick twister, or fine-tipped tweezers (not flat eyebrow tweezers).</li>
              <li><strong>Disposable gloves.</strong> Ticks can carry infections that affect people too.</li>
              <li><strong>A small jar with rubbing alcohol</strong>, or sticky tape, to dispose of the tick.</li>
              <li><strong>Antiseptic</strong> suitable for dogs, or clean water and mild soap, for the bite.</li>
              <li><strong>Good light</strong> and, ideally, a second person to hold your dog calmly.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">How to remove a tick from your dog, step by step</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Keep your dog calm and still.</strong> Have someone hold and reassure your dog, or do it when your dog is sleepy.</li>
              <li><strong>Part the fur</strong> so you can see where the tick enters the skin.</li>
              <li><strong>Grip the tick close to the skin.</strong> With tweezers, grasp the tick’s head, as close to your dog’s skin as you can. With a tick hook, slide it under the tick’s body until the tick sits in the notch.</li>
              <li><strong>Pull straight out, slowly and steadily.</strong> With tweezers, don’t twist or jerk. With a tick hook, follow the tool’s directions; most are designed to be rotated gently.</li>
              <li><strong>Check the tick.</strong> Make sure the whole tick came out. A small dark speck left in the skin may be part of the mouth.</li>
              <li><strong>Dispose of it safely.</strong> Drop it in rubbing alcohol, or seal it in tape. Don’t crush it with your fingers.</li>
              <li><strong>Clean the bite</strong> and wash your hands thoroughly.</li>
              <li><strong>Note the date.</strong> If your dog becomes unwell over the next few weeks, tell your vet when and where you found the tick.</li>
            </ol>

            <p>
              <strong>If part of the tick stays in the skin</strong>, don’t dig for it. Clean the area and leave it; the body usually pushes it out within a few days. See your vet if the spot becomes red, swollen or infected.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What never to do</h2>

            <p>
              These popular methods can make the tick release more saliva and infection into your dog, or burn your dog’s skin:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Don’t burn it</strong> with a match, incense stick or cigarette.</li>
              <li><strong>Don’t use kerosene, petrol, turpentine or nail polish remover.</strong></li>
              <li><strong>Don’t smother it</strong> with oil, Vaseline or soap and wait for it to let go.</li>
              <li><strong>Don’t squeeze the body</strong> or pull it off with your fingers.</li>
              <li><strong>Don’t twist or jerk</strong> with tweezers.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Ticks in your dog’s ears and between the toes</h2>

            <p>
              <strong>Ears:</strong> ticks love the warm folds inside and behind the ears. You can remove ticks on the outer ear flap the same way. <strong>Ticks deep inside the ear canal need a vet</strong>: don’t poke tweezers into the canal.
            </p>

            <p>
              <strong>Between the toes:</strong> spread the toes gently and check between the pads, where ticks often hide after walks. Remove them the same way. A post-walk wipe with a <Link href="/products/paw-cleaner" className={LINK}>paw cleaner</Link> is a good moment to check. See <Link href="/journal/how-to-clean-dog-ears-at-home" className={LINK}>how to clean dog ears at home</Link> and our guide to <Link href="/journal/paw-cleaner-for-dogs-post-walk-paw-care" className={LINK}>post-walk paw care</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Where to check your dog for ticks</h2>

            <p>
              Run your fingers slowly over your dog after every walk, feeling for small bumps. Look especially at:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>inside and behind the <strong>ears</strong></li>
              <li>the <strong>neck</strong>, under the collar</li>
              <li>the <strong>armpits</strong> and <strong>groin</strong></li>
              <li><strong>between the toes</strong></li>
              <li>around the <strong>eyes</strong> and <strong>under the tail</strong></li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Many ticks</strong>, or ticks coming back every few days.</li>
              <li><strong>Ticks inside the ear canal</strong> or near the eyes.</li>
              <li><strong>A bite that becomes red, swollen or infected.</strong></li>
              <li><strong>Signs of tick fever</strong> in the days or weeks after a tick bite: fever, low energy, loss of appetite, pale gums, bleeding from the nose or dark urine. Tick-borne diseases such as ehrlichiosis and babesiosis are common in India and can be serious, so see your vet quickly.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Can you remove ticks from a dog permanently?</h2>

            <p>
              No single treatment removes ticks permanently. Ticks live in grass, soil, walls and bedding, so dogs keep meeting new ones. What works is a <strong>year-round routine</strong>:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>A vet-recommended preventive</strong>, such as a tablet, spot-on or collar, especially in tick season and tick-heavy areas.</li>
              <li><strong>A repellent before walks.</strong> A pesticide-free spray such as <Link href="/products/anti-tick-flea-spray" className={LINK}>Defense</Link>, with vetiver, hinoki cypress, eucalyptus and neem, helps deter ticks before they climb on. It does not kill or remove ticks that are already attached.</li>
              <li><strong>A tick check after every walk.</strong></li>
              <li><strong>Regular baths</strong> with a gentle shampoo, which is also a good time to check the skin.</li>
              <li><strong>Treating the home</strong>, because that’s where many ticks are waiting.</li>
            </ol>

            <p>
              For how medicated and natural tick sprays compare, see <Link href="/journal/best-anti-tick-spray-for-dogs-in-india" className={LINK}>the best anti-tick spray for dogs in India</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How to get rid of ticks in your house</h2>

            <p>
              If you keep finding ticks on your dog even indoors, they may be living in your home. The brown dog tick, the most common tick on Indian dogs, can complete its whole life cycle indoors, hiding in cracks and crevices.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/how-to-remove-ticks/img1.webp"
                alt="A woman vacuuming along the sofa and wall edges while her dog rests on a clean bed"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Wash your dog’s bedding</strong>, blankets and soft toys in hot water every week, and dry them in the sun.</li>
              <li><strong>Vacuum thoroughly</strong>, especially along skirting boards, under furniture, sofa seams, curtains and corners. Empty the vacuum outside.</li>
              <li><strong>Seal cracks</strong> in walls, floors and door frames where ticks hide.</li>
              <li><strong>Treat the home</strong> with a pet-safe home spray, or for a heavy infestation, a professional pest-control service. Keep pets away until surfaces are dry, and tell the service you have pets.</li>
              <li><strong>Keep the garden tidy</strong>: short grass, cleared leaf litter, and no overgrown corners.</li>
              <li><strong>Treat every pet in the house</strong> at the same time, as your vet recommends.</li>
            </ol>

            <h2 className="text-3xl font-display mt-16 mb-6">Ticks on street and community dogs</h2>

            <p>
              Many Indians care for street dogs, which often carry heavy tick loads. The same removal method works, but wear gloves, work only with a dog that trusts you, and contact a local animal welfare group or vet for dogs with many ticks or signs of illness. Repellent sprays and preventives used on community dogs should be chosen with a vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What about home remedies?</h2>

            <p>
              Neem, lemon, vinegar and coconut oil are popular, but most have little evidence behind them, and some can irritate the skin. Our guide to <Link href="/journal/natural-tick-repellents-for-dogs" className={LINK}>natural tick repellents for dogs</Link> explains what’s worth using and what to skip. For removing an attached tick, the only reliable method is a proper tool.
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
