import Link from 'next/link';
import { FAQS, type Faq } from '@/data/faq';

// A short FAQ on the homepage, drawn from data/faq.ts so the answers match /faq
// word for word. Native <details> keeps it server-rendered with no JS.
//
// app/page.tsx emits the matching FAQPage JSON-LD from HOME_FAQS.

const HOME_FAQ_QUESTIONS = [
  'What does 99.5% Natural Origin Index actually mean?',
  'What is probiotic preservation?',
  'Are the products safe for cats?',
  'How does the Anti-Tick & Flea Spray work?',
  'Is delivery free, and how long does it take?',
];

export const HOME_FAQS: Faq[] = HOME_FAQ_QUESTIONS.map((q) => {
  const faq = FAQS.find((f) => f.question === q);
  if (!faq) throw new Error(`HomeFaq: no FAQ in data/faq.ts with the question "${q}"`);
  return faq;
});

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="py-16 md:py-20 bg-[#F8F5F1] border-t border-[#E9E2D7]"
      data-kite-surface="home.faq"
      data-kite-surface-type="faq"
    >
      <div className="max-w-[760px] mx-auto px-6 md:px-8">
        <p className="text-[0.625rem] font-normal tracking-[0.25em] uppercase text-[#8D9A83] mb-3">Questions</p>
        <h2
          id="home-faq-heading"
          className="text-[#3B3A38] leading-[1.15] mb-8 md:mb-10"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: 'clamp(2rem, 3.2vw, 2.625rem)', fontWeight: 300 }}
        >
          What people ask before their first order.
        </h2>

        <div className="border-t border-[#E9E2D7]">
          {HOME_FAQS.map((f) => (
            <details key={f.question} className="group border-b border-[#E9E2D7]">
              <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1rem] md:text-[1.0625rem] font-normal text-[#3B3A38] leading-snug">{f.question}</h3>
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 text-[#8D9A83] text-[1.25rem] leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 text-[0.875rem] font-light text-[#68735F] leading-[1.7]">{f.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-[0.8125rem] font-light text-[#68735F]">
          More answers on ingredients, puppies, returns and cancellations:{' '}
          <Link href="/faq" className="text-[#3B3A38] underline decoration-[#8D9A83] underline-offset-4">
            all FAQs
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
