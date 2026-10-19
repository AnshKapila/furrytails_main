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

// Generated from docs/journal-drafts/17-hinoki-bamboo.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'hinoki-and-bamboo-scent-notes';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "What does hinoki smell like?",
    a: "Clean, woody and bright: a lemony, slightly resinous cypress scent, lighter and cooler than sandalwood or cedar. It is the smell of a traditional Japanese wooden bathtub."
  },
  {
    q: "What is hinoki oil made from?",
    a: "Hinoki oil comes from the wood of the Japanese cypress, Chamaecyparis obtusa. On our carton it is listed as Chamaecyparis Obtusa Wood Oil."
  },
  {
    q: "Can I use the Dry Foam Shampoo on my cat?",
    a: "Yes. It is made for dogs and cats and is a no-rinse, leave-on safe formula. Avoid contact with the eyes."
  },
  {
    q: "Does the Dry Foam Shampoo contain synthetic fragrance?",
    a: "No. The scent comes from hinoki cypress, bamboo and tea leaf, and there is no synthetic fragrance."
  },
  {
    q: "How often can I use a dry shampoo on my dog?",
    a: "Between bath days, as needed – when the coat feels oily or smells stale. It does not replace a full bath when your dog is genuinely dirty."
  },
  {
    q: "Is hinoki the same as the cypress in Defense?",
    a: "Both come from the hinoki tree. The Dry Foam Shampoo uses oil from the wood; [Defense](/journal/vetiver-and-cypress-scent-notes) uses oil from the leaf, alongside vetiver."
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
              Hinoki & Bamboo: The Scent of a Japanese Bathhouse
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Pale wood, steam and quiet. A bath-day scent for days without a bath.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_65%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              Every scent in our range was chosen for a moment. For the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> – the bath you give without water – we wanted something that smelled like a bath anyway. That led us to hinoki.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What is hinoki?</h2>

            <p>
              Hinoki is <em>Chamaecyparis obtusa</em>, the Japanese cypress. Its pale, fine-grained wood has been prized in Japan for more than a thousand years, for temples, shrines and above all for bathtubs. Step into a traditional <em>ofuro</em> and the first thing you notice is the smell of warm hinoki.
            </p>

            <p>
              The scent is woody but bright: lemony, slightly resinous, with a clean, almost soapy freshness. It is lighter and cooler than sandalwood or cedar. On our carton it appears as <strong>Chamaecyparis Obtusa Wood Oil</strong>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Bamboo and white tea</h2>

            <p>
              Bamboo brings a green, airy note – fresh stems rather than anything sweet. It appears on the carton as <strong>Bambusa Vulgaris Extract</strong>.
            </p>

            <p>
              Alongside it, <strong>Camellia Sinensis Leaf Extract</strong> (tea leaf) adds a soft, slightly dry finish. Together they keep the woodiness of the hinoki light, so the coat smells clean rather than perfumed.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/hinoki-bamboo/img1.webp"
                alt="A woman massaging a light foam into the coat of a calm Shiba Inu on a wooden floor"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Why a woody scent for a dry shampoo?</h2>

            <p>
              A dry foam does a specific job: it lifts surface oil and neutralises odour from a coat that is not quite dirty enough for a full bath. A sweet or fruity fragrance on top of a slightly stale coat can smell like a cover-up. A clean, woody scent smells like the coat has actually been washed.
            </p>

            <p>
              It also had to be quiet. A <Link href="/journal/dry-bath-vs-wet-bath-for-dogs" className={LINK}>dry bath</Link> is often used indoors – in the flat, the car, a hotel room – so we wanted a scent that settles into the coat within a minute and doesn’t fill the room.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What else is in the foam</h2>

            <p>
              The Dry Foam Shampoo is a no-rinse, leave-on safe foam for dogs and cats. It contains aloe vera, panthenol (pro-vitamin B5) and glycerin, gentle cleansers and baking soda, and it is <Link href="/journal/the-probiotic-question" className={LINK}>probiotic-preserved</Link>. What’s out of it: synthetic surfactants, parabens, MIT, synthetic fragrance and anything unsafe if licked.
            </p>

            <p>
              To use it: shake well, hold 15 cm from the coat and apply 4–6 sprays from neck to tail. Massage gently through with your hands or a soft brush and let it dry in 60–90 seconds. No water, no rinse, no towelling.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to reach for it</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li>A coat that feels oily or smells stale a few days after a bath</li>
              <li>Cats who will not tolerate water</li>
              <li>Travel, road trips and hotel stays – it is in our <Link href="/travel-essentials" className={LINK}>travel essentials</Link></li>
              <li>Cold winter days when a wet bath and a slow dry are not appealing</li>
              <li>Older dogs for whom a full bath is tiring</li>
            </ul>

            <p>
              Pair it with Refreshing Mist in the <Link href="/products/between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist" className={LINK}>Between-Baths Duo</Link>, or with the Paw Cleaner in the <Link href="/products/no-rinse-duo-remedy-paw-cleaner-dry-foam-shampoo" className={LINK}>No-Rinse Duo</Link>.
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
