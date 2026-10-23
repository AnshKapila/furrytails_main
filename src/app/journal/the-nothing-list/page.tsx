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

// Generated from docs/journal-drafts/50-the-nothing-list.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'the-nothing-list';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What is the Nothing List?",
    a: "It is the “what’s out” panel printed on every Furrytail box: the ingredients we chose not to use in that product. The shampoos leave out sulphates, parabens, MIT, synthetic preservatives and synthetic fragrance; the Anti-Tick & Flea Spray leaves out permethrin, synthetic pyrethroids, DEET, fipronil and synthetic pesticides."
  },
  {
    q: "Is Furrytail shampoo sulphate-free and paraben-free?",
    a: "Yes. The Gentle Daily Shampoo carton lists sulphates and parabens as left out, along with MIT, synthetic preservatives and synthetic fragrance. It cleans with amino acid-derived surfactants and is preserved with a probiotic ferment."
  },
  {
    q: "What is MIT in shampoo?",
    a: "MIT (methylisothiazolinone) is a preservative used in many cosmetics. It is a widely reported cause of contact allergy in people, and the EU restricts it. Furrytail shampoos, Dry Foam and Paw Cleaner don’t contain it."
  },
  {
    q: "Does the Anti-Tick & Flea Spray contain permethrin or DEET?",
    a: "No. Its carton lists permethrin, synthetic pyrethroids, DEET, fipronil and synthetic pesticides as left out. It helps deter ticks and fleas with vetiver, hinoki cypress, eucalyptus and neem. It is for dogs only and doesn’t replace the parasite control your vet recommends."
  },
  {
    q: "Does “nothing your pet doesn’t need” mean the products are chemical-free?",
    a: "No. Everything, including water, is a chemical. The line means we left out the ingredients on the list. Every formula has a Natural Origin Index of 99.5% under ISO 16128-2, and the full ingredient list is printed on the back of each pack."
  },
  {
    q: "Which Furrytail products are for cats?",
    a: "The Gentle Daily Shampoo (all three scents) and Dry Foam Shampoo are made for dogs and cats. The Paw Cleaner, Refreshing Mist and Anti-Tick & Flea Spray are for dogs only."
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
              The Nothing List: What We Leave Out, and Why
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Most labels tell you what’s in the bottle. Ours also tell you what isn’t.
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
              <strong>The Nothing List is the “what’s out” panel printed on every Furrytail box.</strong> It names the ingredients we chose not to use, product by product: sulphates, parabens, MIT and synthetic fragrance in the shampoos; permethrin, DEET and fipronil in the anti-tick spray. Below is every item on it, what it usually does in a formula, why we left it out, and what we use instead. The full ingredient list, by name, is on the back of every pack.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is on the Nothing List?</h2>

            <p>
              The list is word for word from each product’s carton.
            </p>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium">Product</th>
                    <th className="py-3 pr-4 font-medium">What’s left out</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Gentle Daily Shampoo (all three scents)</td>
                    <td className="py-3 pr-4 align-top">Sulphates, parabens, MIT (methylisothiazolinone), synthetic preservatives, synthetic fragrance</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Dry Foam Shampoo</td>
                    <td className="py-3 pr-4 align-top">Synthetic surfactants, parabens, MIT (methylisothiazolinone), synthetic fragrance</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Paw Cleaner</td>
                    <td className="py-3 pr-4 align-top">Synthetic surfactants, parabens, MIT (methylisothiazolinone), synthetic fragrance</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Refreshing Mist</td>
                    <td className="py-3 pr-4 align-top">Synthetic fragrance, alcohol (in harmful concentrations), synthetic preservatives, parabens, heavy fragrance allergens</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Anti-Tick & Flea Spray</td>
                    <td className="py-3 pr-4 align-top">Permethrin, synthetic pyrethroids, DEET, fipronil, synthetic pesticides</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              The shampoos and Dry Foam are made for dogs and cats, so their cartons end with “Nothing your pet doesn’t need.” The Paw Cleaner, Mist and Anti-Tick & Flea Spray are for dogs only, so theirs end with “Nothing your dog doesn’t need.”
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave out sulphates?</h2>

            <p>
              <strong>Sulphates</strong> such as sodium lauryl sulphate are strong, high-foaming cleansers. They are cheap and they lather well, which is why so many shampoos use them. A strong cleanser can also take more of the coat’s natural oils with it than a gentle bath needs to.
            </p>

            <p>
              <strong>What we use instead:</strong> our shampoos clean with <strong>amino acid-derived surfactants</strong>. They are milder and they foam less, so expect less lather and use two passes: the first lifts dirt, the second cleans. A rich lather is not a sign of a cleaner coat. Our article <Link href="/journal/what-we-found-in-most-pet-shampoos" className={LINK}>what we found in most pet shampoos</Link> goes further into surfactants, and <Link href="/journal/sulphate-free-dog-shampoo" className={LINK}>sulphate-free dog shampoo: does it matter?</Link> covers sulphates on their own.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave out synthetic surfactants?</h2>

            <p>
              The <strong>Dry Foam Shampoo</strong> and <strong>Paw Cleaner</strong> are no-rinse, so whatever cleans stays on the coat or the paw. Their cartons list <strong>synthetic surfactants</strong> as left out. Like the bath shampoos, they clean with amino acid-derived surfactants.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave out parabens?</h2>

            <p>
              <strong>Parabens</strong> are preservatives that have been used in cosmetics for decades. They stop bacteria and mould growing in a water-based formula. Some parabens are no longer allowed in cosmetics in the EU, while others are still permitted within limits. Many pet parents now look for paraben-free labels, and we would rather not ask you to weigh it up.
            </p>

            <p>
              <strong>What we use instead:</strong> a probiotic ferment, <strong>Leuconostoc/Radish Root Ferment Filtrate</strong>, keeps the shampoos, Dry Foam and Paw Cleaner stable. <Link href="/journal/the-probiotic-question" className={LINK}>The probiotic question</Link> explains what that does and doesn’t mean.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is MIT, and why leave it out?</h2>

            <p>
              <strong>MIT (methylisothiazolinone)</strong> is a preservative used in many rinse-off and leave-on products. It is one of the most widely reported causes of contact allergy from cosmetics in people, and the EU no longer allows it in leave-on cosmetics and caps how much can go into rinse-off ones. It is on the Nothing List of the shampoos, Dry Foam and Paw Cleaner.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave out synthetic preservatives?</h2>

            <p>
              Every water-based product needs preserving, or it spoils. The Gentle Daily Shampoo and Refreshing Mist cartons list <strong>synthetic preservatives</strong> as left out. The shampoos use the probiotic ferment above; the Mist’s preservatives are listed by name in its ingredient list on the back of the pack.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave out synthetic fragrance?</h2>

            <p>
              A dog’s or cat’s nose is far more sensitive than ours, and a heavy perfume can make bath time harder. <strong>Synthetic fragrance</strong> is on the Nothing List of the shampoos, Dry Foam, Paw Cleaner and Mist. Every Furrytail scent is built within <strong>International Fragrance Association (IFRA)</strong> guidelines, to sit close to the coat rather than fill the room. Our article <Link href="/journal/is-dog-perfume-safe" className={LINK}>is dog perfume safe?</Link> covers scent and pets in more detail.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is left out of the Refreshing Mist?</h2>

            <p>
              The Mist is a leave-on spray for dogs, so its list is about what lingers on the coat:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Synthetic fragrance</strong></li>
              <li><strong>Alcohol (in harmful concentrations)</strong></li>
              <li><strong>Synthetic preservatives</strong></li>
              <li><strong>Parabens</strong></li>
              <li><strong>Heavy fragrance allergens</strong></li>
            </ul>

            <p>
              It is a light, water-based mist. Spray from about 25 cm, 3–5 sprays.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/the-nothing-list/img1.webp"
                alt="A handwritten list with every line crossed out in coral pen"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why leave permethrin, DEET and fipronil out of a tick spray?</h2>

            <p>
              The <strong>Anti-Tick & Flea Spray</strong> is for dogs. It <strong>helps deter</strong> ticks and fleas with plant-derived actives: vetiver, hinoki cypress, eucalyptus and neem. Its carton lists five things left out:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Permethrin</strong>, an insecticide common in dog flea and tick products. It is highly toxic to cats, which matters in any home with both. Our guide <Link href="/journal/can-i-use-dog-shampoo-on-my-cat" className={LINK}>can I use dog shampoo on my cat?</Link> explains why.</li>
              <li><strong>Synthetic pyrethroids</strong>, the wider family of insecticides that permethrin belongs to.</li>
              <li><strong>DEET</strong>, an insect repellent made for people. It is not meant for use on pets.</li>
              <li><strong>Fipronil</strong>, an insecticide used in many spot-on flea and tick treatments.</li>
              <li><strong>Synthetic pesticides</strong> of any kind.</li>
            </ul>

            <p>
              <strong>A deterrent spray is not a treatment.</strong> It does not kill ticks or treat an infestation, and it does not replace the parasite control your vet recommends. Use it alongside regular tick checks. Never use it on cats. More in <Link href="/journal/natural-tick-repellents-for-dogs" className={LINK}>natural tick repellents for dogs</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What doesn’t the Nothing List mean?</h2>

            <p>
              The list says what isn’t in the bottle. It does not make promises it can’t keep:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>It doesn’t mean “chemical-free”.</strong> Everything is made of chemicals, water included.</li>
              <li><strong>It doesn’t mean nothing synthetic is inside.</strong> Every Furrytail formula has a <strong>Natural Origin Index of 99.5%</strong>, calculated under <strong>ISO 16128-2</strong>. That measures where ingredients come from, not whether something is safe or better. <Link href="/journal/natural-origin-index-explained" className={LINK}>How the Natural Origin Index is calculated</Link> explains the number.</li>
              <li><strong>It doesn’t mean no pet will ever react.</strong> Any product can disagree with an individual animal. Patch test first, keep products away from the eyes, and <strong>stop if irritation occurs and see your vet.</strong></li>
              <li><strong>It doesn’t say other brands use these ingredients.</strong> Many don’t. The list is about our formulas.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Why print it on the box?</h2>

            <p>
              Because you shouldn’t have to take our word for it. The Nothing List tells you what we left out at a glance, and the back of every pack lists everything that <strong>is</strong> in, by name. Our guide to <Link href="/journal/reading-the-inci-list" className={LINK}>reading an INCI list</Link> shows how to check any label, ours included. You can also read every Furrytail ingredient list on our <Link href="/ingredients" className={LINK}>ingredients page</Link>.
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
