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

// Generated from docs/journal-drafts/32-calm-grooming.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'calm-grooming-for-anxious-pets';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Is there a calming shampoo for dogs?",
    a: "No shampoo treats anxiety. A gentle, mildly scented shampoo, used in a slow, calm routine, can make bath time less stressful. Furrytail’s Gentle Daily Shampoos have no synthetic fragrance and a skin-close scent."
  },
  {
    q: "What are good calming products for dogs?",
    a: "For grooming, choose mildly scented products, a non-slip mat, absorbent towels and treats. For ongoing anxiety, ask your vet; they can suggest a plan or a qualified behaviourist."
  },
  {
    q: "How do I calm my dog during a bath?",
    a: "Bathe when your dog is tired, prepare everything first, use a non-slip mat and lukewarm water from a jug, keep water out of the face, talk softly, reward often and dry gently."
  },
  {
    q: "Which Furrytail scent is the mildest?",
    a: "Violet Leaf & Muslin is the softest and most skin-close of the three Gentle Daily Shampoos."
  },
  {
    q: "Do strong-smelling shampoos upset dogs?",
    a: "They can. A dog’s sense of smell is far stronger than ours, so a heavy perfume can be overwhelming. A mild, skin-close scent is kinder."
  },
  {
    q: "How do I bathe a cat that panics?",
    a: "Often you don’t need to. A waterless dry foam made for cats lets you clean the coat by hand without a tub. See your vet if handling causes real distress."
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
              Calm Grooming: How to Make Bath Time Easier for an Anxious Pet
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              No bottle can promise a calm pet. A gentler bath day can.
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
              Search for “calming products for dogs” and you will find sprays, collars, chews and shampoos promising a relaxed pet. It is worth being clear about what grooming products can and cannot do. <strong>No shampoo or mist treats anxiety.</strong> But the way you groom – the scent you choose, how you handle your pet, the pace of the routine – can make bath day noticeably calmer for both of you.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why grooming stresses so many pets</h2>

            <p>
              For a dog or cat, a bath can mean a lot of unfamiliar things at once: slippery surfaces, running water, being held still, water in the ears, a loud dryer, and a strong new smell on their own coat. Pets who were not handled much when young, rescues, older animals and noise-sensitive dogs often find it hardest.
            </p>

            <p>
              Signs your pet is stressed include:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>lip licking, yawning or turning the head away</li>
              <li>ears pinned back, tail tucked, whites of the eyes showing</li>
              <li>panting, trembling or drooling</li>
              <li>trying to escape, freezing, growling or hissing</li>
            </ul>

            <p>
              If you see these, slow down. A calm bath is one your pet can tolerate without fear, even if it takes several short sessions to get there.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Scent matters more than you think</h2>

            <p>
              Dogs and cats experience the world through their noses, and their sense of smell is far stronger than ours. A heavily perfumed shampoo that smells pleasant to you can be overwhelming on an animal who has to wear it for days. That is one of the most overlooked reasons a pet rubs against the carpet, rolls on the floor or seems unsettled after a bath.
            </p>

            <p>
              What helps is a <strong>mild, skin-close fragrance</strong>. Our <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoos</Link> are IFRA-compliant with <strong>no synthetic fragrance</strong>, and the scent stays close to the coat rather than filling the room. Of the three, <Link href="/journal/violet-leaf-and-muslin-scent-notes" className={LINK}>Violet Leaf & Muslin</Link> is the softest – green and clean-cotton – and the one we suggest for scent-sensitive pets and quiet homes. <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Santal & White Tea</Link> is warm and woody, the scent we describe as leaving the coat “softer and calmer” to the touch.
            </p>

            <p>
              To be precise about that: the scents are chosen to be gentle, not to sedate or treat stress.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">A step-by-step calmer bath</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Pick your moment.</strong> Bathe after a walk and a meal, when your pet is tired and content – not when they are already wound up.</li>
              <li><strong>Prepare everything first.</strong> Towels, shampoo, a jug and treats within reach, so you never leave your pet or rush.</li>
              <li><strong>Brush before you wet.</strong> Tangles pull when wet. A calm brushing session is also a good warm-up.</li>
              <li><strong>Make the floor grippy.</strong> A non-slip mat or a folded towel in the tub stops the scrabbling that frightens many dogs.</li>
              <li><strong>Use lukewarm water and a jug.</strong> A spray of water is louder and scarier than a gentle pour. Start at the paws and work up.</li>
              <li><strong>Keep water out of the face and ears.</strong> Wipe the face with a damp cloth instead.</li>
              <li><strong>Lather slowly.</strong> Low-lather, sulphate-free shampoos are quieter and rinse faster.</li>
              <li><strong>Talk softly and reward often.</strong> Small treats and a calm voice throughout.</li>
              <li><strong>Dry gently.</strong> Towel with pressure rather than vigorous rubbing. If the dryer frightens your pet, use more towels and a warm room instead – see <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>how to dry a dog after a bath</Link>.</li>
            </ol>

            <p>
              Start puppies and kittens early, with short, happy sessions; <Link href="/journal/puppy-first-bath-and-grooming-basics" className={LINK}>your puppy’s first bath</Link> explains how.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/calm-grooming/img1.webp"
                alt="A calm tabby cat on a towel being gently stroked before grooming"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">For pets who can’t face a bath at all</h2>

            <p>
              Some pets, especially cats and very anxious dogs, may never enjoy a full bath. You don’t always need one. A waterless <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> cleans the coat with your hands, with no tub, no running water and no dryer. It is made for dogs and cats, is leave-on safe and has a quiet hinoki and bamboo scent. For many nervous pets, a few minutes of massage with a dry foam is a far calmer experience than the bathroom.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">After the bath: keep it quiet</h2>

            <p>
              Let your pet settle somewhere warm and familiar. If you like a light scent for the close moments afterwards, our <Link href="/products/refreshing-mist" className={LINK}>Refreshing Mist</Link> is a soft, water-based dog fragrance; use a few sprays from 25 cm, never near the face, and skip it on days your dog seems unsettled. It is for dogs only. <Link href="/journal/is-dog-perfume-safe" className={LINK}>Is dog perfume safe?</Link> explains how to use one gently.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When anxiety needs more than a gentle routine</h2>

            <p>
              Grooming can be calmer; it cannot treat anxiety. <strong>See your vet</strong> if your pet:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>panics, shakes or hides for long periods</li>
              <li>is anxious when left alone, or around noise such as Diwali crackers</li>
              <li>becomes aggressive when handled</li>
              <li>shows a sudden change in behaviour</li>
            </ul>

            <p>
              Your vet can rule out pain – a common hidden cause of grooming fear – and suggest a plan, sometimes with a qualified behaviourist. Never give your pet human calming medicines. Our <Link href="/journal/diwali-pet-safety-tips" className={LINK}>Diwali pet safety guide</Link> covers noise anxiety.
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
