import { useId } from 'react';
import { PRODUCT_COMPARE } from '@/data/product-compare';

// "Furrytail vs a typical ..." table. Content lives in data/product-compare.ts;
// renders nothing for products without an entry (bundles).

export default function CompareChart({ productId, className = '' }: { productId: string; className?: string }) {
  const headingId = useId();
  const compare = PRODUCT_COMPARE[productId];
  if (!compare) return null;

  return (
    <section className={className} aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="text-[#3B3A38] mb-5 md:mb-6"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(1.5rem, 2.4vw, 1.875rem)', fontWeight: 300, lineHeight: 1.2 }}
      >
        Furrytail vs. a {compare.them.toLowerCase()}
      </h2>

      <table className="w-full table-fixed border-collapse text-left" style={{ fontFamily: 'var(--font-inter)' }}>
        <colgroup>
          <col className="w-[28%]" />
          <col className="w-[38%]" />
          <col className="w-[34%]" />
        </colgroup>
        <thead>
          <tr>
            <td />
            <th scope="col" className="bg-[#E4E8DF] px-3 md:px-4 pt-4 pb-3 text-[0.625rem] font-normal tracking-[0.18em] uppercase text-[#3B3A38]">
              Furrytail
            </th>
            <th scope="col" className="px-3 md:px-4 pt-4 pb-3 text-[0.625rem] font-normal tracking-[0.18em] uppercase text-[#8D9A83]">
              {compare.them}
            </th>
          </tr>
        </thead>
        <tbody>
          {compare.rows.map((row, i) => {
            const last = i === compare.rows.length - 1;
            return (
              <tr key={row.label}>
                <th scope="row" className="py-3 pr-3 align-top text-[0.75rem] font-normal text-[#68735F] border-t border-[#E9E2D7]">
                  {row.label}
                </th>
                <td className={`bg-[#E4E8DF] px-3 md:px-4 py-3 align-top text-[0.8125rem] text-[#3B3A38] border-t border-[#D3DACB] ${last ? 'pb-4' : ''}`}>
                  {row.ours}
                </td>
                <td className="px-3 md:px-4 py-3 align-top text-[0.8125rem] font-light text-[#3B3A38]/60 border-t border-[#E9E2D7]">
                  {row.theirs}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-4 text-[0.6875rem] font-light leading-relaxed text-[#3B3A38]/50" style={{ fontFamily: 'var(--font-inter)' }}>
        &ldquo;Typical&rdquo; describes what is common in the category, not any one brand. Check the label of the one you use.
      </p>
    </section>
  );
}
