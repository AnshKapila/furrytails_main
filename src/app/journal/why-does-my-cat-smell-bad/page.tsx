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

// Generated from docs/journal-drafts/47-why-does-my-cat-smell-bad.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'why-does-my-cat-smell-bad';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "Why does my cat smell bad all of a sudden?",
    a: "A sudden smell often means a medical cause: a dental problem, an ear infection, an abscess, a urinary problem or a cat that has stopped grooming because of pain or illness. See your vet."
  },
  {
    q: "Why does my cat smell bad after pooping?",
    a: "Usually faeces caught in the fur around the bottom, common in long-haired and overweight cats. Clean gently with a damp cloth and ask about a hygiene trim. Repeated soft stools need a vet."
  },
  {
    q: "Why does my cat smell when it’s scared?",
    a: "Frightened cats can release their anal glands, which smell strong and fishy. It’s normal occasionally; a lingering smell needs a vet."
  },
  {
    q: "How can I make my cat smell good?",
    a: "Brush regularly, keep the litter box clean, spot-clean dirty areas and use a waterless foam made for cats on greasy patches. Never use perfume on a cat."
  },
  {
    q: "Can I use dog deodorant spray on my cat?",
    a: "No, unless the label says it is for cats. Many dog sprays are for dogs only, and cats groom off whatever is on their coat."
  },
  {
    q: "Should I bathe my cat if it smells?",
    a: "Only after you’ve found the cause. If the coat is just dirty or greasy, a waterless foam or a gentle bath with a cat-safe shampoo can help. If the smell comes from the mouth, ears or a wound, see a vet."
  },
  {
    q: "Why does my older cat smell?",
    a: "Older cats often groom less because of arthritis, dental pain or illness, so their coat gets greasy and smelly. Help with brushing and spot-cleaning, and ask your vet about the cause."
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
              Why Does My Cat Smell Bad? Causes and What Helps
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              A healthy cat barely smells at all. When yours does, it’s worth finding out why.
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
              <strong>A healthy cat should have almost no smell.</strong> If your cat smells bad, the most common causes are a <strong>dirty or matted bottom</strong>, <strong>bad breath from dental disease</strong>, an <strong>ear infection</strong>, a <strong>skin problem</strong> or a <strong>cat that can’t groom itself</strong>, often because it is older, overweight or in pain. Brushing, careful spot-cleaning and a gentle waterless foam help with coat smells, but a strong, new or persistent smell usually needs a vet.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Find where the smell is coming from</h2>

            <p>
              Sniff gently around your cat’s head, mouth, ears, coat and back end. The location tells you most of what you need to know.
            </p>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium">Smell from</th>
                    <th className="py-3 pr-4 font-medium">Likely causes</th>
                    <th className="py-3 pr-4 font-medium">What to do</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">The bottom</td>
                    <td className="py-3 pr-4 align-top">Faeces caught in fur, diarrhoea, anal glands</td>
                    <td className="py-3 pr-4 align-top">Clean gently; see a vet if it keeps happening</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">The mouth</td>
                    <td className="py-3 pr-4 align-top">Dental disease, gum infection</td>
                    <td className="py-3 pr-4 align-top">Vet dental check</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">The ears</td>
                    <td className="py-3 pr-4 align-top">Ear infection, ear mites</td>
                    <td className="py-3 pr-4 align-top">Vet check; don’t put anything in the ear</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">The coat</td>
                    <td className="py-3 pr-4 align-top">Greasy fur, an older cat that can’t groom, something it rolled in</td>
                    <td className="py-3 pr-4 align-top">Brush, spot-clean, waterless foam</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">A specific spot</td>
                    <td className="py-3 pr-4 align-top">Wound or abscess, often after a fight</td>
                    <td className="py-3 pr-4 align-top">Vet promptly</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">The urine</td>
                    <td className="py-3 pr-4 align-top">Urinary infection, kidney problems</td>
                    <td className="py-3 pr-4 align-top">Vet, especially if it’s urinating more or less</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">The common causes of a smelly cat</h2>

            <h3 className="text-2xl font-display mt-10 mb-4">1. A dirty or matted bottom</h3>

            <p>
              Long-haired cats, overweight cats and older cats often can’t clean their back end, so faeces get caught in the fur. It is one of the most common reasons a cat “smells bad after pooping”.
            </p>

            <p>
              <strong>What helps:</strong> gently clean the area with a soft, damp cloth or unscented pet wipe. Comb out small tangles. For heavy matting, ask a groomer or vet for a <strong>hygiene trim</strong>; don’t cut mats with scissors close to the skin. Repeated soft stools need a vet.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">2. Bad breath</h3>

            <p>
              Dental disease is very common in adult cats. Breath that smells foul, along with drooling, red gums or reluctance to eat, needs a vet’s dental check.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">3. Ears</h3>

            <p>
              A yeasty or sour smell from the ears, dark wax, head shaking or scratching can mean an infection or ear mites. See a vet; don’t put cotton buds or home remedies into a cat’s ear.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">4. A cat that can’t groom</h3>

            <p>
              Cats who are <strong>older, overweight, arthritic or unwell</strong> often stop grooming parts of their body, especially the lower back and base of the tail. The coat becomes greasy, flaky and smelly. <strong>A sudden change in grooming is a reason to see your vet</strong>, because it often signals pain or illness. Read <Link href="/journal/cat-dandruff-and-greasy-fur" className={LINK}>cat dandruff and greasy fur</Link>.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">5. Skin infections and wounds</h3>

            <p>
              A cat that has been in a fight can develop an <strong>abscess</strong>, a painful swelling that may burst and smell foul. Skin infections, yeast and some parasites also cause odour. These need a vet.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">6. Anal glands and fear</h3>

            <p>
              Some people notice their cat <strong>smells bad when scared</strong>, at the vet or in the car. Frightened cats can release their anal glands, which smell strong and fishy. An occasional episode is normal; a lingering smell or scooting needs a vet.
            </p>

            <h3 className="text-2xl font-display mt-10 mb-4">7. Something it rolled in, or the litter box</h3>

            <p>
              Sometimes the answer is simple: a dirty litter box, something spilled on the coat, or a smoky kitchen. Clean the litter box daily and the smell usually goes.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/why-cat-smells/img1.webp"
                alt="A woman gently wiping an older cat’s coat with a soft damp cloth"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">How to help a smelly cat at home</h2>

            <p>
              Once a medical cause is ruled out:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li><strong>Brush regularly.</strong> Daily for long-haired cats, a few times a week for short-haired ones. Brushing removes oil, loose hair and dead skin.</li>
              <li><strong>Spot-clean</strong> dirty areas with a soft, damp cloth.</li>
              <li><strong>Use a waterless foam</strong> on greasy or slightly smelly areas. Furrytail <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> is made for cats and dogs: a no-rinse foam that absorbs surface oils and neutralises odour, with no synthetic fragrance. Massage a little in by hand, let it dry and brush through. See our <Link href="/journal/best-dry-shampoo-for-cats-in-india" className={LINK}>best dry shampoo for cats</Link> review.</li>
              <li><strong>Bathe only when needed</strong>, with a shampoo made for cats. Furrytail <Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className={LINK}>Gentle Daily Shampoo</Link> is made for cats and dogs, with no synthetic fragrance; Violet Leaf & Muslin is the softest scent. Our guide <Link href="/journal/can-you-bathe-a-cat" className={LINK}>can you bathe a cat?</Link> shows how.</li>
              <li><strong>Keep the litter box clean</strong>, scooped daily and washed weekly.</li>
              <li><strong>Wash bedding</strong> every week or two.</li>
            </ol>

            <h2 className="text-3xl font-display mt-16 mb-6">Never use perfume on a cat</h2>

            <p>
              It’s tempting to cover the smell, but <strong>don’t spray perfume, deodorant or dog sprays on a cat</strong>. Cats groom off whatever is on their coat, and many products, including dog sprays, aren’t made for cats. Most dog sprays, including Furrytail Refreshing Mist and Defense, are for dogs only. Fix the cause instead.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Why does my cat smell bad after a bath?</h2>

            <p>
              Usually because the coat wasn’t fully dried, or shampoo was left in the fur. Rinse until the water runs clear and towel dry thoroughly in a warm room. If the smell returns quickly, it’s coming from somewhere else: the mouth, ears, skin or bottom.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li>the smell is <strong>new, strong or sudden</strong></li>
              <li>your cat has <strong>stopped grooming</strong> or its coat looks greasy and unkempt</li>
              <li>you notice <strong>bad breath, drooling or red gums</strong></li>
              <li>there’s a <strong>swelling, wound or discharge</strong></li>
              <li>your cat is <strong>scooting, licking its bottom</strong> a lot, or has <strong>diarrhoea</strong></li>
              <li>your cat seems <strong>unwell, is eating less</strong> or is hiding</li>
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
