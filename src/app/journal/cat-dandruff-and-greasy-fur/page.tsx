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

// Generated from docs/journal-drafts/48-cat-dandruff-and-greasy-fur.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'cat-dandruff-and-greasy-fur';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Why does my cat have dandruff?",
    a: "Usually because it isn’t grooming properly (often from weight, age or arthritis), or from dry indoor air, diet, parasites or a skin condition. See your vet if it appears suddenly or comes with itching or hair loss."
  },
  {
    q: "Why does my cat have dandruff on its back?",
    a: "The lower back is the hardest place for a cat to reach, so dandruff there often means under-grooming, commonly in overweight or older cats. Gentle combing helps, and a vet can check for pain or weight issues."
  },
  {
    q: "Why is my cat’s fur greasy?",
    a: "Greasy fur usually means a cat isn’t grooming, often because of weight, age, pain or illness. A greasy patch at the tail base can be “stud tail”. See your vet if it’s new."
  },
  {
    q: "How do I get rid of cat dandruff at home?",
    a: "Brush or comb regularly, help with hard-to-reach spots, use a gentle waterless foam made for cats on greasy patches, and keep your cat hydrated. Persistent dandruff needs a vet."
  },
  {
    q: "Is there a shampoo for cat dandruff?",
    a: "A gentle shampoo made for cats can help keep the coat clean, but it doesn’t fix the cause. Medicated shampoos should only be used on your vet’s advice."
  },
  {
    q: "Can I cut my cat’s matted fur?",
    a: "Small mats can be teased apart. Don’t cut mats close to the skin with scissors: cat skin is easily cut. Ask a groomer or vet."
  },
  {
    q: "How can I tell dandruff from flea dirt?",
    a: "Put the flakes on a damp white tissue. Dandruff stays white; flea dirt turns reddish-brown."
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
              Cat Dandruff, Greasy and Matted Fur: Causes and Grooming Help
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              A cat’s coat is one of the first places illness shows. Flakes and grease are worth reading.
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
              <strong>Cat dandruff and greasy fur are usually signs that a cat isn’t grooming properly</strong>, often because it is overweight, older, arthritic or unwell, or because of dry air, diet, parasites or a skin condition. Regular brushing and gentle grooming help, but <strong>a sudden change in your cat’s coat is a reason to see your vet</strong>, because it often signals something underneath.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why cat coats go flaky, greasy or matted</h2>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium">What you see</th>
                    <th className="py-3 pr-4 font-medium">Common causes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">White flakes, especially on the back</td>
                    <td className="py-3 pr-4 align-top">Under-grooming, dry indoor air (AC or heaters), diet low in fatty acids, mites, skin conditions</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Greasy, clumped fur on the lower back or tail</td>
                    <td className="py-3 pr-4 align-top">Can’t reach to groom (weight, age, arthritis), excess oil at the tail base (“stud tail”)</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Greasy chin with black dots</td>
                    <td className="py-3 pr-4 align-top">Feline chin acne</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Mats on the back, belly or behind the legs</td>
                    <td className="py-3 pr-4 align-top">Long hair that isn’t brushed, an older or overweight cat, a cat in pain</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">A generally dirty, unkempt look</td>
                    <td className="py-3 pr-4 align-top">A cat that has stopped grooming; often illness, pain or dental disease</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-display mt-10 mb-4">The under-grooming problem</h3>

            <p>
              Cats spend hours a day grooming. When they stop, it’s usually because they <strong>can’t</strong>: a cat carrying extra weight can’t reach its lower back, an older cat with <strong>arthritis</strong> finds twisting painful, and a cat with <strong>dental pain</strong> may stop using its tongue to groom. The result is dandruff and grease, almost always on the <strong>back and base of the tail</strong>. That’s why “cat dandruff on back” and “greasy fur on back” are such common searches.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">Dry air and diet</h3>

            <p>
              Air-conditioning in summer and heaters in winter dry the skin. A diet low in essential fatty acids can make the coat dull and flaky. Ask your vet before changing food or adding supplements.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">Parasites and skin conditions</h3>

            <p>
              <strong>Fleas</strong>, <strong>mites</strong> (including <em>Cheyletiella</em>, sometimes called “walking dandruff”) and fungal infections such as <strong>ringworm</strong> can cause flaking, itching and hair loss. Allergies and other skin conditions can too. These need a vet’s diagnosis.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Dandruff or flea dirt?</h2>

            <p>
              Comb some of the flakes onto a damp white tissue or paper towel.
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Dandruff</strong> stays white.</li>
              <li><strong>Flea dirt</strong> turns reddish-brown as it dissolves, because it’s digested blood. That means fleas: see your vet for a cat-safe treatment, and <strong>never use a dog flea product on a cat</strong>. See <Link href="/journal/can-i-use-dog-shampoo-on-my-cat" className={LINK}>can I use dog shampoo on my cat</Link>.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">How to help at home</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Brush or comb regularly.</strong> It spreads natural oils, lifts flakes and prevents mats. Short-haired cats a few times a week, long-haired cats daily. Use a fine-toothed metal comb for flakes and a wide-toothed comb for long coats.</li>
              <li><strong>Help with the hard-to-reach spots.</strong> Gently comb the lower back and tail base for cats who can’t reach.</li>
              <li><strong>Clean greasy patches</strong> with a waterless foam made for cats. Furrytail <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> is a no-rinse foam for cats and dogs that absorbs surface oils, with no synthetic fragrance. Massage a little in, let it dry and comb through. See our <Link href="/journal/best-dry-shampoo-for-cats-in-india" className={LINK}>best dry shampoo for cats</Link> review.</li>
              <li><strong>Bathe occasionally if needed</strong>, with a gentle shampoo made for cats. Furrytail <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link> is made for cats and dogs: amino acid cleansers, pH-balanced, a sensitive-skin formulation with no synthetic fragrance. Rinse thoroughly. Our guide <Link href="/journal/can-you-bathe-a-cat" className={LINK}>can you bathe a cat?</Link> shows how.</li>
              <li><strong>Keep your cat hydrated</strong> with fresh water, and consider a humidifier in very dry rooms.</li>
              <li><strong>Help your cat stay a healthy weight</strong>, with your vet’s guidance. Weight loss often fixes under-grooming on its own.</li>
            </ol>

            <div className="my-16">
              <Image
                src="/images/journal/cat-dandruff-greasy-fur/img1.webp"
                alt="A plump white and ginger cat stretching on a sunny wooden floor"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How to deal with matted fur safely</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Small mats:</strong> hold the fur at the base, close to the skin, so you don’t pull, and gently tease the mat apart with your fingers or a wide-toothed comb, working from the outside in.</li>
              <li><strong>Large or tight mats, or mats close to the skin:</strong> <strong>don’t cut them out with scissors.</strong> Cat skin is thin and stretches into the mat, so it is very easy to cut. A groomer or vet can clip them safely.</li>
              <li><strong>Mats around the bottom</strong> in long-haired cats: ask about a <strong>hygiene trim</strong>.</li>
              <li><strong>Prevent mats</strong> with daily combing for long-haired cats like Persians. See our <Link href="/journal/persian-cat-grooming-at-home" className={LINK}>Persian cat grooming guide</Link>.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li>the coat changes <strong>suddenly</strong>, or your cat <strong>stops grooming</strong></li>
              <li><strong>itching, scratching, scabs</strong> or <strong>hair loss</strong></li>
              <li><strong>red, inflamed or broken skin</strong></li>
              <li><strong>flea dirt</strong> or a suspicion of mites</li>
              <li>a cat that is <strong>losing or gaining weight</strong>, drinking more or seems unwell</li>
              <li>dandruff that doesn’t improve after a few weeks of brushing</li>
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
