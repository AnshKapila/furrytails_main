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

// Generated from docs/journal-drafts/24-persian-cat-grooming.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'persian-cat-grooming-at-home';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How often should I bathe a Persian cat?",
    a: "Many Persians need a bath every four to six weeks, because their long, dense coat gets oily. Always comb out every tangle first."
  },
  {
    q: "What shampoo is safe for a Persian cat?",
    a: "A shampoo made for cats. Furrytail’s Gentle Daily Shampoo is made for dogs and cats. Never use human shampoo."
  },
  {
    q: "How often should I comb a Persian cat?",
    a: "Every day. The fine undercoat tangles into mats within days."
  },
  {
    q: "How do I remove mats from a Persian cat?",
    a: "Work small tangles out gently with a comb, holding the hair at the skin. Don’t cut mats with scissors; large or tight mats need a groomer or vet."
  },
  {
    q: "How do I clean Persian cat tear stains?",
    a: "Wipe gently from the inner corner outward with a soft cloth dampened with clean water, once or twice a day. See a vet for red, swollen or weeping eyes."
  },
  {
    q: "Can I use dry shampoo on my Persian cat?",
    a: "Yes, if it is made for cats. Furrytail’s Dry Foam Shampoo is made for dogs and cats and is leave-on safe. Avoid the eyes."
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
              Persian Cat Grooming at Home: Daily Combing, Bathing and Eyes
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Most cats groom themselves. A Persian needs you to do half the job.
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
              Persian cats have the longest, densest coat of any common breed, and a flat face that makes self-grooming harder. Left alone, that coat mats – often close to the skin, where it pulls and hurts. A short daily routine prevents almost all of it.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Daily combing: ten minutes that save the coat</h2>

            <p>
              A Persian’s undercoat is so fine that loose hair tangles into mats within days.
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Comb every day</strong>, ideally at the same calm time, such as after a meal.</li>
              <li>Start with a <strong>wide-toothed metal comb</strong>, then a fine one. Combs find tangles that brushes glide over.</li>
              <li>Work in small sections, from the skin outward. Hold the hair near the skin when you meet a tangle, so you don’t pull.</li>
              <li>Pay attention to the armpits, belly, behind the ears, the ruff and the “trousers” on the back legs.</li>
              <li>Keep sessions short and end with a treat. A cat who expects grooming to be pleasant comes back for it.</li>
            </ul>

            <p>
              Never cut out a mat close to the skin with scissors – cat skin is thin and easy to nick. A tight, large mat is a job for a groomer or vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Do Persian cats need baths?</h2>

            <p>
              Unlike most cats, often yes. Many Persians need a bath every four to six weeks, because the coat gets oily and the face and rear collect mess. Our guide to <Link href="/journal/can-you-bathe-a-cat" className={LINK}>whether you can bathe a cat</Link> covers the basics.
            </p>

            <p>
              <strong>Before:</strong> comb out every tangle; water tightens mats. Trim nails. Have everything ready, with warm (not hot) water and a non-slip mat.
            </p>

            <p>
              <strong>During:</strong> use a shampoo made for cats – human shampoo and many dog shampoos are not suitable. Our <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link> is made for dogs and cats; the soft Violet Leaf & Muslin scent is a good fit for a cat that lives on your sofa. Lather slowly, keep clear of the eyes, take extra care around the face and rinse until the water runs clean.
            </p>

            <p>
              <strong>After:</strong> towel-dry, then use a quiet dryer on a low, warm setting while combing, if your cat tolerates it. A Persian coat left damp mats quickly.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/persian-cat/img1.webp"
                alt="A woman wrapping a grey Persian cat in a soft towel after a bath"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Between baths: waterless care</h2>

            <p>
              For cats who hate water, or for a coat that is just a little oily, the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> is made for dogs and cats and is leave-on safe. Massage a small amount through the coat, avoiding the eyes, and comb through as it dries.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Eyes and face</h2>

            <p>
              The flat Persian face often means tear staining. Wipe gently around the eyes once or twice a day with a soft cloth dampened with clean water, from the inner corner outward, using a fresh section for each eye. Keep the folds of the face clean and dry. Red, swollen or weeping eyes, or a change in discharge, need a vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Hairballs and the rear end</h2>

            <p>
              Daily combing removes the loose hair your cat would otherwise swallow, which is the best defence against hairballs. Many owners ask a groomer for a “sanitary trim” around the rear to keep it clean.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">A simple Persian routine</h2>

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
                    <td className="py-3 pr-4 align-top">Daily</td>
                    <td className="py-3 pr-4 align-top">Comb to the skin; wipe the eyes</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Weekly</td>
                    <td className="py-3 pr-4 align-top">Check ears, nails and the rear</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Between baths</td>
                    <td className="py-3 pr-4 align-top">Dry foam for an oily coat</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Every 4–6 weeks</td>
                    <td className="py-3 pr-4 align-top">Bath after a full comb-out; dry completely</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Every 2–3 months</td>
                    <td className="py-3 pr-4 align-top">Groomer for a tidy and sanitary trim</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <p>
              Matted fur close to the skin, red or flaky skin, sores, eye discharge that changes colour, constant scratching or a cat who suddenly stops grooming all need a vet.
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
