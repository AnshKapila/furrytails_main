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

// Generated from docs/journal-drafts/49-cat-hair-fall-vs-shedding.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'cat-hair-fall-vs-shedding';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Why is my cat shedding so much?",
    a: "Usually normal seasonal shedding, especially in spring and summer, or steady year-round shedding in indoor cats. Heat, stress and long hair add to it. See a vet if you notice bald patches, itching or red skin."
  },
  {
    q: "What is the reason for cat hair fall?",
    a: "Most hair fall is normal shedding. Abnormal hair loss can come from over-grooming, fleas, ringworm, allergies, hormonal problems or poor nutrition, and needs a vet."
  },
  {
    q: "How can I reduce cat hair fall at home?",
    a: "Brush regularly, feed a complete cat food, keep your cat hydrated, reduce stress, and bathe only when needed with a gentle cat shampoo."
  },
  {
    q: "Is there a shampoo for cat hair fall?",
    a: "No shampoo stops normal shedding. A gentle cat shampoo keeps the coat clean and helps loosen dead hair for brushing. Patchy hair loss needs a vet."
  },
  {
    q: "Why is my cat losing hair in patches?",
    a: "Patchy hair loss isn’t normal shedding. Common causes are over-grooming, fleas, ringworm and allergies. See your vet."
  },
  {
    q: "When is cat shedding season in India?",
    a: "Cats usually shed more in spring and summer, but indoor cats in India often shed steadily all year because of air-conditioning and artificial light."
  },
  {
    q: "Why is my Persian cat losing so much hair?",
    a: "Persians shed constantly, and loose hair mats if it isn’t combed daily. Daily combing helps; bald patches or itching need a vet."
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
              Cat Hair Fall vs Shedding: What’s Normal and What Isn’t
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Every cat sheds. Not every cat should be losing hair.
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
              <strong>Most “cat hair fall” is normal shedding</strong>: cats lose old hair all the time, more in spring and summer, and indoor cats in India often shed all year. Shedding is <strong>even</strong>, across the whole coat. Hair loss that leaves <strong>bald patches, thin areas, broken hairs, scabs or red skin</strong>, or comes with <strong>over-grooming or itching</strong>, isn’t normal shedding, and needs a vet. No shampoo stops normal shedding, but regular brushing makes a big difference.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Normal shedding vs hair loss</h2>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium"></th>
                    <th className="py-3 pr-4 font-medium">Normal shedding</th>
                    <th className="py-3 pr-4 font-medium">Hair loss that needs a vet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Where</td>
                    <td className="py-3 pr-4 align-top">Evenly across the coat</td>
                    <td className="py-3 pr-4 align-top">Patches, thin areas, one spot</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Skin underneath</td>
                    <td className="py-3 pr-4 align-top">Healthy, no redness</td>
                    <td className="py-3 pr-4 align-top">Red, scaly, scabby or broken</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Behaviour</td>
                    <td className="py-3 pr-4 align-top">Normal grooming</td>
                    <td className="py-3 pr-4 align-top">Over-grooming, licking, scratching</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Timing</td>
                    <td className="py-3 pr-4 align-top">Seasonal or steady</td>
                    <td className="py-3 pr-4 align-top">Sudden or getting worse</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Coat</td>
                    <td className="py-3 pr-4 align-top">Full, healthy</td>
                    <td className="py-3 pr-4 align-top">Broken hairs, bald spots</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why do cats shed so much in India?</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Seasons.</strong> Cats shed more as days get longer and warmer, often heavily in spring and summer.</li>
              <li><strong>Indoor living.</strong> Artificial light and air-conditioning blur the seasons, so many indoor cats in Indian cities shed steadily all year.</li>
              <li><strong>Heat and humidity.</strong> A thick coat in Indian summers often sheds more.</li>
              <li><strong>Breed.</strong> Long-haired cats like <strong>Persians</strong> shed more visibly, and their loose hair mats if it isn’t combed out. See our <Link href="/journal/persian-cat-grooming-at-home" className={LINK}>Persian cat grooming guide</Link>.</li>
              <li><strong>Stress.</strong> A move, a new pet or a vet visit can cause a sudden temporary shed.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Common causes of abnormal hair loss</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Over-grooming</strong> from stress, boredom, pain or allergies. Cats often lick the belly, inner thighs and legs bald.</li>
              <li><strong>Fleas and flea allergy</strong>, often with hair loss near the base of the tail. Use only a cat-safe flea treatment from your vet; never a dog flea product. See <Link href="/journal/can-i-use-dog-shampoo-on-my-cat" className={LINK}>can I use dog shampoo on my cat</Link>.</li>
              <li><strong>Ringworm</strong>, a fungal infection that causes round patches of hair loss and <strong>can spread to people</strong>. See a vet promptly.</li>
              <li><strong>Allergies</strong> to food or the environment.</li>
              <li><strong>Hormonal and other medical conditions</strong>, especially in older cats.</li>
              <li><strong>Poor nutrition</strong>, which shows up as a dull, thin coat.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">What helps at home</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Brush regularly.</strong> It is the single best thing you can do. Brushing removes loose hair before it lands on your sofa or ends up as hairballs. Short-haired cats a few times a week, long-haired cats daily, more in shedding season.</li>
              <li><strong>Use the right tool.</strong> A soft rubber brush or grooming glove for short coats; a slicker brush and wide-toothed comb for long coats.</li>
              <li><strong>Feed a complete, balanced cat food</strong> and ask your vet before adding supplements.</li>
              <li><strong>Keep your cat hydrated.</strong> A water fountain encourages many cats to drink more.</li>
              <li><strong>Bathe only when needed</strong>, with a gentle shampoo made for cats. A bath can loosen dead undercoat, which then brushes out. Furrytail <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link> is made for cats and dogs: amino acid cleansers, pH-balanced, a sensitive-skin formulation with no synthetic fragrance. Our guide <Link href="/journal/can-you-bathe-a-cat" className={LINK}>can you bathe a cat?</Link> explains how.</li>
              <li><strong>Reduce stress</strong> with routine, hiding places and play.</li>
            </ol>

            <div className="my-16">
              <Image
                src="/images/journal/cat-hair-fall/img1.webp"
                alt="A tabby cat drinking from a ceramic water fountain at home"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Can a shampoo stop cat hair fall?</h2>

            <p>
              <strong>No shampoo stops normal shedding</strong>, whatever the label promises. Shedding is how a healthy coat renews itself. A gentle shampoo keeps the coat and skin clean and can help loosen dead hair before brushing, but if your cat is losing hair in patches, the cause needs a vet’s diagnosis, not a stronger shampoo. Our <Link href="/journal/best-cat-shampoo-in-india" className={LINK}>best cat shampoo</Link> review compares gentle options.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Persian cat hair fall</h2>

            <p>
              Persians have long, dense coats that shed constantly and mat quickly. Loose hair that isn’t combed out tangles into mats close to the skin. Comb every day, pay attention behind the ears, under the legs and around the bottom, and ask a groomer about a hygiene trim. Bald patches or itching still need a vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>bald patches</strong> or thinning areas</li>
              <li><strong>red, scaly, scabby or broken skin</strong></li>
              <li><strong>over-grooming</strong>, licking or scratching</li>
              <li><strong>round patches</strong> of hair loss (possible ringworm)</li>
              <li>hair loss with <strong>weight change, more drinking</strong> or a change in behaviour</li>
              <li><strong>sudden</strong> heavy hair loss</li>
            </ul>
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
