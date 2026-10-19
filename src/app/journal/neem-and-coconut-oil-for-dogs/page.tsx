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

// Generated from docs/journal-drafts/31-neem-coconut-oil.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'neem-and-coconut-oil-for-dogs';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Is neem good for dogs’ skin?",
    a: "Neem has been studied for antimicrobial and insect-repellent properties, mostly outside veterinary settings. It is most reliable in a properly formulated product. Don’t apply raw neem oil neat, and see a vet for skin conditions."
  },
  {
    q: "Can I put coconut oil on my dog?",
    a: "A very thin layer on dry paw pads or elbows can help. Too much on the coat makes it greasy, and dogs will lick it off. Ask your vet before using it for a skin problem."
  },
  {
    q: "Is homemade dog shampoo safe?",
    a: "It is hard to get right. Homemade mixes are often the wrong pH, can be harsh or hard to rinse and have no preservation. A mild, pH-balanced dog shampoo is a better choice."
  },
  {
    q: "Can I bathe my dog with besan?",
    a: "Besan can be hard to rinse out of a thick coat, and residue can irritate the skin. A gentle dog shampoo rinses more cleanly."
  },
  {
    q: "Is neem oil safe for dogs?",
    a: "Neat neem oil can irritate some dogs’ skin and is unpleasant if licked. Use neem in a product formulated for dogs."
  },
  {
    q: "Does coconut oil help dog paws?",
    a: "A thin layer can moisturise dry, cracked pads. Keep paws clean first, and see a vet for cracks that bleed or look infected."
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
              Neem, Coconut Oil and Homemade Dog Shampoo: What the Evidence Says
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Natural is a good place to start. It is not the same thing as safe, or effective.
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
              Every Indian household has a remedy. Neem leaves for the skin, coconut oil for dry paws, a besan and curd bath to make the coat shine. Many of these ideas come from a sensible place. Some hold up; some don’t; and a few can cause the very problems they promise to solve.
            </p>

            <p>
              Here is what is known about the most popular ones. As always: <strong>for itching, sores, hair loss or anything that looks like a skin condition, see your vet first.</strong>
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Neem</h2>

            <p>
              <strong>What it is:</strong> <em>Azadirachta indica</em>, the neem tree, a staple of traditional Indian care for centuries.
            </p>

            <p>
              <strong>What the evidence suggests:</strong> Neem has been widely studied, mostly in laboratory and human research, for antimicrobial and insect-repellent properties. Good-quality veterinary evidence for home neem remedies on dogs is limited.
            </p>

            <p>
              <strong>How to use it sensibly:</strong>
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Neem in a formulated product</strong> is the most reliable way to use it. Neem extract is part of our <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link> formula and of <Link href="/products/anti-tick-flea-spray" className={LINK}>Defense</Link>, where it adds a deterrent layer alongside vetiver and cypress.</li>
              <li><strong>Raw neem oil</strong> is thick, strong-smelling and can irritate some dogs’ skin. It is also unpleasant if licked. Don’t apply it neat.</li>
              <li><strong>Boiled neem-leaf water</strong> as a rinse is popular, but strength varies with every batch. If you use it, keep it weak, patch-test first and stop if the skin reddens.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Coconut oil</h2>

            <p>
              <strong>What it is:</strong> a kitchen staple, rich in fatty acids, used on human hair and skin across South India.
            </p>

            <p>
              <strong>What the evidence suggests:</strong> coconut oil can moisturise the skin’s surface, which is why people like it for dry, cracked paw pads and noses. Evidence that it treats skin conditions in dogs is weak.
            </p>

            <p>
              <strong>How to use it sensibly:</strong>
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>A <strong>very thin layer</strong> on dry pads or elbows can help, used sparingly.</li>
              <li><strong>Too much on the coat</strong> makes it greasy, attracts dust and can leave a dog smelling rancid in the heat.</li>
              <li><strong>Dogs lick it off.</strong> Large amounts eaten can upset the stomach and add calories. Ask your vet before giving it as a supplement.</li>
            </ul>

            <div className="my-16">
              <Image
                src="/images/journal/neem-coconut-oil/img1.webp"
                alt="A woman’s open hands beside a relaxed dog lying on a rug"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Homemade dog shampoo</h2>

            <p>
              Recipes online use dish soap, baking soda, vinegar, besan (chickpea flour), curd or reetha (soapnut).
            </p>

            <p>
              <strong>The problem is pH and balance.</strong> A dog’s skin has a different pH from ours, and a shampoo needs to clean without stripping the skin’s oils, rinse out completely and stay free of contamination. Homemade mixes are hard to get right:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Dish soap</strong> is a strong degreaser: excellent for pans, harsh on skin.</li>
              <li><strong>Vinegar and lemon</strong> are acidic and can sting.</li>
              <li><strong>Baking soda</strong> is alkaline and drying in quantity.</li>
              <li><strong>Besan and curd</strong> can be hard to rinse out of a thick coat, and residue left in the coat can irritate the skin. Curd can also spoil and smell.</li>
              <li><strong>No preservation.</strong> Home mixtures can grow bacteria within days.</li>
            </ul>

            <p>
              Our guide on <Link href="/journal/can-i-use-human-shampoo-on-my-dog" className={LINK}>human shampoo and dogs</Link> explains why pH matters, and <Link href="/journal/what-does-natural-mean-in-pet-care" className={LINK}>what “natural” means in pet care</Link> explains why natural ingredients still need careful formulating.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Other remedies worth a mention</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Haldi (turmeric) paste:</strong> stains the coat and skin; skip it on the coat, and see a vet for wounds.</li>
              <li><strong>Aloe vera:</strong> soothing in formulated products – it is in our shampoo and <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link> – but don’t let dogs chew the plant itself.</li>
              <li><strong>Camphor, kerosene and strong home-mixed oil blends:</strong> never use these on dogs.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">The better way to use nature</h2>

            <p>
              The ingredients behind many home remedies are genuinely useful – that is why neem, aloe vera and oat appear in our formulas. The difference is formulation: the right ingredient, at the right level, in a pH-balanced base, preserved so it stays safe in the bottle. Our shampoo, for example, is cleansed with amino acid-derived surfactants and <Link href="/journal/the-probiotic-question" className={LINK}>preserved with probiotics</Link>, 99.5% natural origin by ISO 16128-2.
            </p>

            <p>
              Nature, made reliable.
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
