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

// Generated from docs/journal-drafts/27-dog-ear-cleaning.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'how-to-clean-dog-ears-at-home';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How do I clean my dog’s ears at home?",
    a: "Wipe only the visible outer ear and the entrance to the canal with a soft, dry cotton pad or one lightly dampened with a vet-recommended ear cleaner. Never push anything into the canal."
  },
  {
    q: "Can I use cotton buds to clean my dog’s ears?",
    a: "No. Cotton buds push wax deeper and can damage the ear canal or eardrum."
  },
  {
    q: "How often should I clean my dog’s ears?",
    a: "Check them weekly and wipe the outer ear only when it looks dirty. Your vet may recommend a routine for dogs with ear problems."
  },
  {
    q: "Why do my dog’s ears smell?",
    a: "A sour or yeasty smell, especially with dark wax, redness or scratching, is often a sign of an ear problem that needs a vet."
  },
  {
    q: "Should I clean my dog’s ears after a bath?",
    a: "Dry them. Gently wipe the inside of the ear flap and the opening with a soft, dry towel after every bath and swim."
  },
  {
    q: "Why is my dog shaking its head?",
    a: "Frequent head-shaking or ear scratching can mean irritation, infection or something stuck in the ear. See your vet."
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
              How to Clean Your Dog’s Ears at Home (Safely)
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              Most ear problems start quietly. A weekly look catches them early.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_40%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              A dog’s ear canal is shaped like an “L”: it runs down, then turns in towards the eardrum. That shape traps moisture, wax and debris, especially in floppy-eared breeds – and it is why poking around inside an ear does more harm than good.
            </p>

            <p>
              Good ear care at home is mostly <strong>looking, wiping and drying</strong>. Anything more is for your vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Which dogs need more ear care?</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Floppy-eared breeds</strong> such as Labradors, Golden Retrievers, Cocker Spaniels, Beagles and Basset Hounds, whose ears fold over and trap warmth and moisture.</li>
              <li><strong>Hairy-eared breeds</strong> such as Shih Tzus, Poodles and Lhasa Apsos, where hair grows inside the ear.</li>
              <li><strong>Swimmers and monsoon walkers</strong>, whose ears get wet often.</li>
              <li><strong>Dogs with allergies or a history of ear trouble.</strong></li>
            </ul>

            <p>
              Upright-eared dogs, such as German Shepherds, still collect dust and need a regular check.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">The weekly ear check</h2>

            <p>
              Once a week, in good light:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Lift the ear</strong> and look inside. Healthy ears are pale pink and clean, with only a little light wax.</li>
              <li><strong>Smell.</strong> A healthy ear smells of very little. A sour, yeasty or bad smell is a sign to see your vet.</li>
              <li><strong>Look for</strong> redness, swelling, dark or crumbly wax, discharge, scabs or anything stuck – like grass seeds in summer.</li>
              <li><strong>Reward</strong> your dog. Ear checks should be a pleasant, everyday thing.</li>
            </ol>

            <h2 className="text-3xl font-display mt-16 mb-6">How to clean the outer ear</h2>

            <p>
              If the visible part of the ear is a little dusty or waxy:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>Use a <strong>soft, dry cotton pad or soft cloth</strong>, or one lightly dampened with an ear cleaner recommended by your vet.</li>
              <li><strong>Wipe only what you can see</strong>: the inside of the ear flap and the entrance to the canal.</li>
              <li>Be gentle, and stop if your dog seems sore.</li>
            </ul>

            <div className="my-16">
              <Image
                src="/images/journal/ear-cleaning/img1.webp"
                alt="A woman gently wiping the outer ear of a beagle with a soft cotton pad"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <p>
              <strong>Never put cotton buds into the ear canal.</strong> They push wax and debris deeper and can damage the canal or eardrum. Don’t use hydrogen peroxide, alcohol, oils or home remedies inside the ear; they can irritate the skin or make an existing problem worse. If your vet recommends regular cleaning with a liquid cleaner, ask them to show you how.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Ears and bath time</h2>

            <p>
              Water in the ear canal is a common start to ear trouble.
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Keep water out of the ears</strong> while bathing. Wet the head last, or wipe the face with a damp cloth instead of pouring water over it.</li>
              <li><strong>Keep shampoo out of the ear canal</strong>, and rinse the outer ear well. Even a gentle shampoo like our <Link href="/products/gentle-daily-shampoo-fig-neroli" className={LINK}>Gentle Daily Shampoo</Link> is for the coat, not the inside of the ear.</li>
              <li><strong>Dry the ears after every bath and swim</strong>: gently wipe the inside of the flap and the opening with a soft, dry towel.</li>
            </ul>

            <p>
              Our <Link href="/journal/how-to-bathe-a-dog-at-home" className={LINK}>step-by-step bath guide</Link> builds this into the routine.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How often should you clean a dog’s ears?</h2>

            <p>
              Check every week. Wipe the outer ear only when it looks dirty. Many dogs’ ears clean themselves well; cleaning too often can irritate them. Dogs with ear trouble may need a cleaning routine from your vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Signs of an ear problem</h2>

            <p>
              See your vet if your dog:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>shakes their head or scratches their ears a lot</li>
              <li>has red, swollen, hot or painful ears</li>
              <li>has dark, crumbly, smelly wax or discharge</li>
              <li>tilts their head, loses balance or seems unsteady</li>
              <li>has a swollen, puffy ear flap</li>
              <li>cries when you touch their ears</li>
            </ul>

            <p>
              Ear infections can be painful and need the right diagnosis and treatment. A smell that comes back soon after a bath can also start in the ears; see <Link href="/journal/why-your-dog-still-smells-after-a-bath" className={LINK}>why your dog still smells after a bath</Link>.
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
