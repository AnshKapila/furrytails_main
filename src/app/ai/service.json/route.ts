// /ai/service.json - what Furrytail sells and how buying works, for AI
// assistants. Products come live from WooCommerce; ordering facts match /shipping
// and SHIPPING_POLICY in lib/seo.ts. Change them together.

import { fetchProducts } from '@/lib/woo';
import { getBaseUrl } from '@/lib/site-url';
import { ORG_NAME, SHIPPING_POLICY, speciesPlural } from '@/lib/seo';

export const revalidate = 3600;

export async function GET() {
  const base = getBaseUrl();
  const products = await fetchProducts().catch(() => []);
  const s = SHIPPING_POLICY;

  return Response.json(
    {
      name: ORG_NAME,
      service: 'Online store selling natural grooming products for dogs and cats',
      url: `${base}/shop`,
      capabilities: [
        'Sell natural grooming products for dogs and cats online, delivered across India',
        'Answer product questions by email or WhatsApp',
        'Publish vet-written dog and cat grooming guides in the journal',
      ],
      areaServed: 'India',
      currency: 'INR',
      products: products.map((p) => ({
        name: p.name,
        url: `${base}/products/${p.id}`,
        price: p.price,
        ...(p.volume ? { size: p.volume } : {}),
        for: speciesPlural(p),
        category: p.category,
      })),
      ordering: {
        delivery: `Free delivery across India on every order, in ${s.handlingDays[0] + s.transitDays[0]}–${s.handlingDays[1] + s.transitDays[1]} days`,
        returns: `Unopened products can be returned within ${s.returnDays} days of delivery; Furrytail pays the return shipping`,
        payment: 'Online at checkout by UPI, card or net banking. Cash on delivery is not available.',
        cancellation: 'Orders can be cancelled within 6 hours of placing them',
        policy: `${base}/shipping`,
      },
      alsoSoldOn: ['Amazon.in', 'Flipkart'],
      contact: { email: 'hello@furrytailjoy.com', whatsapp: '+91 87967 86531' },
    },
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  );
}
