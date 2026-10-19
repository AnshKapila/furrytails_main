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

// Generated from docs/journal-drafts/46-can-i-use-dog-shampoo-on-my-cat.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'can-i-use-dog-shampoo-on-my-cat';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Can I use dog shampoo on my cat?",
    a: "Only if the label says it is made for cats too. Never use a dog flea or tick product on a cat unless it is labelled for cats, as some contain permethrin, which can be fatal to cats."
  },
  {
    q: "Can I use dog flea shampoo on my cat?",
    a: "Not unless it is labelled for cats. Many dog flea and tick products contain permethrin or other ingredients that are toxic to cats. Ask your vet for a cat-safe flea treatment."
  },
  {
    q: "What happens if I used dog shampoo on my cat?",
    a: "If it was a plain dog shampoo, rinse thoroughly and watch for irritation. If it was a flea or tick product, watch for drooling, twitching, tremors or a wobbly walk, and see a vet immediately if you notice any."
  },
  {
    q: "Can I use puppy shampoo on my cat?",
    a: "Only if it is labelled for kittens or cats. Many shampoos are made for both puppies and kittens."
  },
  {
    q: "Is there a shampoo for both dogs and cats?",
    a: "Yes. Furrytail Gentle Daily Shampoo and Dry Foam Shampoo are both made for dogs and cats, as are several others on the market. Check the label."
  },
  {
    q: "Is Himalaya Erina-EP safe for cats?",
    a: "Its listing says it is for dogs and cats. Always follow the label, and ask your vet before using any tick or flea product on a cat."
  },
  {
    q: "Can I use my dog’s tick spray on my cat?",
    a: "Only if the label says it is for cats. Furrytail Defense is for dogs only."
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
              Can I Use Dog Shampoo on My Cat? What’s Safe and What Isn’t
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              One bottle for the dog and the cat is convenient. Whether it’s safe depends entirely on the label.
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
              <strong>You can use a dog shampoo on a cat only if the label says it is made for cats too.</strong> Never use a dog <strong>flea or tick</strong> shampoo, spray or spot-on on a cat unless it is labelled for cats: some contain <strong>permethrin</strong>, an insecticide that is safe for dogs but can be <strong>fatal to cats</strong>. A plain dog shampoo isn’t poisonous in the same way, but it isn’t made for a cat’s skin or its habit of grooming everything off. The safest choice is a shampoo made for both, or one made for cats.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why cats aren’t small dogs</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Cats groom constantly.</strong> Whatever isn’t rinsed off gets licked off, so a cat swallows far more of its shampoo than a dog does.</li>
              <li><strong>Cats process some chemicals differently.</strong> Their livers can’t break down certain compounds that dogs handle easily, which is why some dog products are toxic to cats.</li>
              <li><strong>Cats have very sensitive noses.</strong> A strongly perfumed dog shampoo can make bath time far more stressful.</li>
              <li><strong>Cat skin can be delicate</strong>, and a cleanser that suits a muddy Labrador may be too strong for a cat.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">The one rule that matters: check for permethrin</h2>

            <p>
              <strong>Permethrin</strong> is a common insecticide in dog flea and tick products. It is highly toxic to cats, even in small amounts, and even from close contact with a freshly treated dog.
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Never use a dog flea or tick product on a cat</strong> unless the label says it is for cats.</li>
              <li><strong>Keep cats away from a dog</strong> that has just had a permethrin spot-on until it has dried, as the vet or label directs.</li>
              <li><strong>Read the active ingredients</strong> on every flea and tick product in a home with cats.</li>
            </ul>

            <p>
              <strong>Signs of permethrin poisoning in a cat</strong> include drooling, twitching, tremors, shaking, a wobbly walk and seizures, usually within hours. <strong>This is an emergency: wash the product off with mild washing-up liquid and lukewarm water if you can do so safely, and get to a vet immediately.</strong>
            </p>

            <p>
              For tick protection on dogs in a home with cats, see <Link href="/journal/best-anti-tick-spray-for-dogs-in-india" className={LINK}>the best anti-tick spray for dogs</Link>, which covers which products suit which species.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">What about plain dog shampoo?</h2>

            <p>
              A plain dog shampoo, with no flea or tick actives, isn’t toxic in the same way. But it may still:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li>carry a <strong>strong fragrance</strong> that stresses your cat</li>
              <li>use <strong>cleansers stronger</strong> than a cat’s coat needs</li>
              <li>leave <strong>residue</strong> your cat will groom off</li>
              <li>not have been <strong>tested or considered for cats</strong> at all</li>
            </ul>

            <p>
              <strong>If you’ve used a plain dog shampoo on your cat once</strong>, rinse thoroughly and watch for redness, itching or excessive licking. If your cat seems unwell, call your vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Can I use puppy shampoo on my cat?</h2>

            <p>
              Only if it’s labelled for kittens or cats. “Puppy” means gentle for young dogs, not suitable for cats. Many products are labelled <strong>“for puppies and kittens”</strong>, and those are fine for the age on the label.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Shampoos made for both dogs and cats</h2>

            <p>
              The easiest answer in a home with both is a shampoo made for both. Plenty exist, including:
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Furrytail <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link></strong>, made for dogs and cats: cleansed with amino acids, pH-balanced, a sensitive-skin formulation with no synthetic fragrance, preserved with probiotics. For a cat, Violet Leaf & Muslin is the softest scent.</li>
              <li><strong>Furrytail <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link></strong>, a no-rinse foam for dogs and cats with no synthetic fragrance, for cats who won’t go near water.</li>
              <li><strong>Virbac Episoothe</strong>, an oatmeal-based soothing shampoo labelled for dogs and cats.</li>
              <li><strong>Natural Remedies Fresh Me Up</strong>, a waterless foam for dogs, cats and pups.</li>
            </ul>

            <p>
              Our <Link href="/journal/best-cat-shampoo-in-india" className={LINK}>best cat shampoo</Link> and <Link href="/journal/best-dry-shampoo-for-cats-in-india" className={LINK}>best dry shampoo for cats</Link> reviews compare more options.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/dog-shampoo-on-cat/img1.webp"
                alt="A woman reading the back label of a bottle while her cat sits beside her"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How to read a label in a home with cats</h2>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Look for “for cats” or “for dogs and cats”</strong> on the front or back.</li>
              <li><strong>Check the active ingredients</strong> on any flea, tick or medicated product, especially for permethrin and other pyrethroids.</li>
              <li><strong>Check the minimum age</strong> for kittens.</li>
              <li><strong>Look for a full ingredient list</strong>, so you can check what your cat will groom off.</li>
              <li><strong>When in doubt, ask your vet</strong> before using it.</li>
            </ol>

            <h2 className="text-3xl font-display mt-16 mb-6">What about human shampoo on a cat?</h2>

            <p>
              No. Human shampoo, including baby shampoo, is made for human skin and hair. See <Link href="/journal/can-i-use-human-shampoo-on-my-dog" className={LINK}>can I use human shampoo on my dog</Link>, which applies to cats as well.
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
