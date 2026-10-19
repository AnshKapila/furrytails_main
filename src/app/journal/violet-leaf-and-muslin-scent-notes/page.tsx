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

// Generated from docs/journal-drafts/16-violet-leaf-muslin.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'violet-leaf-and-muslin-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does violet leaf smell like?",
    a: "Green and fresh: cut stems, cucumber skin and damp earth, with only a faint floral hint. It is much less sweet than the violet flower."
  },
  {
    q: "What is the difference between violet leaf and violet flower?",
    a: "Both come from the sweet violet plant, Viola odorata. The flower smells sweet and powdery; the leaf smells green and watery. Our shampoo uses Viola Odorata Leaf Extract."
  },
  {
    q: "What does muslin add to the scent?",
    a: "A soft, clean-cotton finish that rounds off the green of the violet leaf. It is listed on the carton as Muslin Essential Oil."
  },
  {
    q: "Is Violet Leaf & Muslin shampoo suitable for cats?",
    a: "Yes. The Gentle Daily Shampoo is made for dogs and cats. Lather slowly, keep clear of the eyes and rinse thoroughly."
  },
  {
    q: "Which Furrytail shampoo has the lightest scent?",
    a: "Violet Leaf & Muslin is the softest and most skin-close of the three; Fig & Neroli is the freshest and brightest."
  },
  {
    q: "Does the shampoo contain synthetic fragrance?",
    a: "No. All three Gentle Daily Shampoos are IFRA-compliant and contain no synthetic fragrance."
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
              Violet Leaf & Muslin: A Softer Kind of Clean
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Green, gentle and close to the skin. The scent of fresh sheets on a quiet afternoon.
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
              Say “violet” and most people think of something sweet and powdery: old-fashioned sweets, a grandmother’s handkerchief. That is the flower. Our scent is built on the leaf, which is a different thing entirely.
            </p>

            <p>
              Violet Leaf & Muslin is the softest of our three shampoo fragrances. Here is what each note is and why we put them together.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Violet leaf is green, not sweet</h2>

            <p>
              The sweet violet plant, <em>Viola odorata</em>, gives perfumers two very different materials. The flower smells powdery and sweet. The leaf smells green: fresh-cut stems, cucumber skin, wet earth after rain, with only a faint floral echo of the flower.
            </p>

            <p>
              That green freshness is what we wanted. It feels clean without being sharp, and it does not have the cloying sweetness that makes some floral pet shampoos feel heavy on a coat.
            </p>

            <p>
              On our carton the leaf appears as <strong>Viola Odorata Leaf Extract</strong>. If a label says “violet” and you want to know whether it means the leaf, the flower or a synthetic aroma chemical, the <Link href="/journal/reading-the-inci-list" className={LINK}>INCI list</Link> is the place to check.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What does muslin bring?</h2>

            <p>
              Muslin is the fine, breathable cotton cloth that has been woven in India for centuries, famously in Dhaka and Bengal. As a scent idea it stands for what that cloth feels like: soft, clean, air-dried, a little warm from the sun.
            </p>

            <p>
              In the shampoo it appears on the carton as <strong>Muslin Essential Oil</strong>. It rounds off the green of the violet leaf and gives the fragrance its calm, skin-close finish – the part you notice when your dog has dried and settled.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/violet-leaf-muslin/img1.webp"
                alt="A Persian cat and a small white dog curled up together on fresh white cotton sheets"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How it smells on your dog or cat</h2>

            <p>
              In the bath you get the green first – cool, leafy, almost watery. As the coat dries it softens into something closer to clean cotton. It is IFRA-compliant, contains no synthetic fragrance and stays close to the coat for up to 48 hours.
            </p>

            <p>
              This is the scent for people who don’t want their pet to “smell of perfume” at all. It smells like a clean animal on a clean sofa.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Who it suits</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Homes that prefer quiet scents.</strong> If strong fragrances give you a headache, start here.</li>
              <li><strong>Cats and dogs who share a sofa.</strong> The Gentle Daily Shampoo is made for dogs and cats, and a soft scent suits a shared, nose-height life.</li>
              <li><strong>Small, close-to-you breeds.</strong> Lap dogs live at nose height. A soft fragrance makes sense.</li>
              <li><strong>Winter.</strong> Its clean-cotton warmth suits cold months and closed windows.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Same formula, different scent</h2>

            <p>
              Violet Leaf & Muslin is one of three <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoos</Link>, and only the fragrance changes between them. Each one is cleansed with amino acid-derived surfactants instead of sulphates, <Link href="/journal/the-probiotic-question" className={LINK}>preserved with probiotics</Link> instead of parabens or MIT, pH-balanced for sensitive skin and 99.5% natural origin (ISO 16128-2).
            </p>

            <p>
              Colloidal oatmeal, aloe vera and vegetable glycerin soothe and hydrate; a guar conditioner with camellia oil and vitamin E leaves the coat softer. Expect gentle lather, and give it two passes. Our <Link href="/journal/how-to-bathe-a-dog-at-home" className={LINK}>step-by-step bath guide</Link> walks through the whole ritual.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Choosing between our three scents</h2>

            <p>
              Fresh and citrus-green: <Link href="/journal/fig-and-neroli-scent-notes" className={LINK}>Fig & Neroli</Link>. Warm and woody: <Link href="/journal/santal-a-primer" className={LINK}>Santal & White Tea</Link>. Soft, green and clean: Violet Leaf & Muslin.
            </p>

            <p>
              Want all three? The <Link href="/products/bath-ritual-trio" className={LINK}>Bath Ritual Trio</Link> has them together, and <Link href="/products/the-complete-ritual-violet-leaf-muslin" className={LINK}>The Complete Ritual – Violet Leaf & Muslin</Link> adds Defense, the Paw Cleaner and Refreshing Mist for dogs.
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
