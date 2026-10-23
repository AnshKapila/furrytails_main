// Google Ads landing pages: one per product per market (/lp/<slug> for India,
// /us/lp/<slug> for the US). Copy is matched to the search terms each ad group
// buys (`adKeywords`, documentation only - never rendered).
//
// Every fact here restates the mono carton (see product-ingredients memory and
// src/data/product-seo.ts). No lick-safe claims, no treatment claims, no
// prices in copy - prices come live from WooCommerce on India pages; US pages
// link to Amazon US (no prices shown, Amazon owns the price).
//
// Strategy and campaign notes: docs/us-launch-strategy.md.

import type { Market } from '@/lib/markets';
import { usVolume } from '@/lib/markets';

export interface AdLandingFaq {
  q: string;
  a: string;
}

export interface AdLanding {
  slug: string;
  market: Market;
  /** WooCommerce product slugs. More than one = an option picker (scents). */
  productIds: string[];
  optionLabel?: string;
  /** Short label per product id for the picker, e.g. "Santal & White Tea". */
  optionNames?: Record<string, string>;
  species: 'Dogs' | 'Dogs & cats';
  size: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  highlights: string[];
  benefits: { title: string; body: string }[];
  formulaIn: string[];
  formulaOut: string[];
  steps: string[];
  goodToKnow: string;
  forWho: string[];
  faqs: AdLandingFaq[];
  closing: { headline: string; body: string };
  /** Ad group search terms this page is written for. Not rendered. */
  adKeywords: string[];
}

const GENTLE_DAILY_IDS = [
  'gentle-daily-shampoo-santal-white-tea',
  'gentle-daily-shampoo-fig-neroli',
  'gentle-daily-shampoo-violet-leaf-muslin',
];
const GENTLE_DAILY_NAMES = {
  'gentle-daily-shampoo-santal-white-tea': 'Santal & White Tea',
  'gentle-daily-shampoo-fig-neroli': 'Fig & Neroli',
  'gentle-daily-shampoo-violet-leaf-muslin': 'Violet Leaf & Muslin',
};

// ─── India ──────────────────────────────────────────────────────────────────

const IN_PAGES: AdLanding[] = [
  {
    slug: 'gentle-daily-shampoo',
    market: 'in',
    productIds: GENTLE_DAILY_IDS,
    optionLabel: 'Choose your scent',
    optionNames: GENTLE_DAILY_NAMES,
    species: 'Dogs & cats',
    size: '250 ml',
    metaTitle: 'Sulphate-Free Dog & Cat Shampoo | Furrytail',
    metaDescription:
      'Gentle Daily Shampoo: sulphate-free, pH-balanced and made for sensitive skin. Cleansed with amino acids, preserved with probiotics. For dogs and cats.',
    eyebrow: 'Sulphate-free · For dogs & cats',
    headline: 'A gentle shampoo for every bath, not just bath day.',
    subhead:
      'Cleansed with amino acids, preserved with probiotics and made for sensitive skin. A clean, skin-close scent, with no synthetic fragrance.',
    highlights: ['Sulphate-free', 'pH-balanced', 'No synthetic fragrance', 'Dogs & cats'],
    benefits: [
      {
        title: 'Gentle, bath after bath',
        body: 'Amino acid-derived cleansers clean without the squeaky, stripped feel. A sensitive-skin, pH-balanced formulation, made with vet consultation.',
      },
      {
        title: 'A scent that stays close',
        body: 'IFRA-compliant fragrance in three scents that stays close to the coat. Clean, never a heavy perfume.',
      },
      {
        title: 'Nothing it doesn’t need',
        body: 'No sulphates, parabens, MIT, synthetic preservatives or synthetic fragrance. 99.5% natural origin (ISO 16128-2).',
      },
      {
        title: 'One bottle for the home',
        body: 'Made for dogs and cats, and for puppies over 12 weeks. Ask your vet about younger puppies.',
      },
    ],
    formulaIn: [
      'Amino acid-derived cleansers',
      'Preserved with probiotics',
      'IFRA-compliant fragrance',
      '99.5% natural origin (ISO 16128-2)',
    ],
    formulaOut: ['Sulphates', 'Parabens', 'MIT', 'Synthetic preservatives', 'Synthetic fragrance'],
    steps: [
      'Brush the coat to lift loose hair.',
      'Wet the coat right down to the skin.',
      'Lather gently. Expect less foam than you are used to.',
      'Two shampoo washes: shampoo, rinse, then shampoo again. The first lifts dirt, the second cleans down to the skin.',
      'Rinse until the water runs clear, then dry thoroughly.',
    ],
    goodToKnow:
      'A routine shampoo, not a tick or medicated one. For itching, sores or hair loss, see your vet.',
    forWho: [
      'Dogs bathed every few weeks',
      'Sensitive skin',
      'Homes with dogs and cats',
      'Owners who want a clean scent, not a perfume',
    ],
    faqs: [
      {
        q: 'Why does it foam less than other shampoos?',
        a: 'It uses gentle amino acid-derived cleansers instead of sulphates, which make big lather. Two shampoo washes give the best clean.',
      },
      {
        q: 'Which scent should I choose?',
        a: 'Santal & White Tea is warm and woody, Fig & Neroli is bright and fresh, and Violet Leaf & Muslin is the softest. The formula is the same in all three.',
      },
      {
        q: 'Can I use it on my cat or puppy?',
        a: 'Yes. It is made for dogs and cats, and for puppies over 12 weeks. Ask your vet about younger puppies.',
      },
      {
        q: 'How often can I bathe my dog with it?',
        a: 'It is gentle enough for regular baths. Most dogs do well with a bath every few weeks, more often in the monsoon.',
      },
      {
        q: 'Is it a tick or medicated shampoo?',
        a: 'No. It is a gentle routine shampoo. For ticks, use a repellent before walks and ask your vet about a preventive.',
      },
    ],
    closing: {
      headline: 'The bath your dog gets most deserves the gentlest shampoo.',
      body: 'Free delivery across India in 3–5 days, and 7-day returns on unopened products.',
    },
    adKeywords: [
      'sulphate free dog shampoo',
      'natural dog shampoo',
      'dog shampoo for sensitive skin',
      'best dog shampoo in india',
      'cat shampoo',
      'dog and cat shampoo',
      'mild dog shampoo',
    ],
  },
  {
    slug: 'dry-foam-shampoo',
    market: 'in',
    productIds: ['dry-foam-shampoo'],
    species: 'Dogs & cats',
    size: '100 ml',
    metaTitle: 'Waterless Dry Shampoo for Dogs & Cats | Furrytail',
    metaDescription:
      'Dry Foam Shampoo: a no-rinse foam for dogs and cats that lifts surface oils and odour between baths. No water, no tub, dries in 60–90 seconds.',
    eyebrow: 'No rinse · For dogs & cats',
    headline: 'A bath without the bath.',
    subhead:
      'A no-rinse foam that lifts surface oils and neutralises odour between baths. 4–6 sprays, massage in, dry in 60–90 seconds.',
    highlights: ['No water, no rinse', 'Dogs & cats', 'No synthetic fragrance', 'Probiotic preserved'],
    benefits: [
      {
        title: 'Clean, not just scented',
        body: 'Absorbs surface oils and neutralises odour, with a light conditioning finish from aloe vera, panthenol and glycerin.',
      },
      {
        title: 'No tub, no towel, no dryer',
        body: 'Cleaned by hand in a minute, which many pets who dislike baths find far easier.',
      },
      {
        title: 'Made to stay on',
        body: 'A leave-on safe formula. No synthetic surfactants, parabens, MIT or synthetic fragrance.',
      },
      {
        title: 'Goes where you go',
        body: '100 ml fits any bag: monsoon days, car rides, hotel stays and busy weeks.',
      },
    ],
    formulaIn: ['Aloe vera', 'Panthenol', 'Glycerin', 'Sodium bicarbonate', 'Hinoki cypress & bamboo'],
    formulaOut: ['Synthetic surfactants', 'Parabens', 'MIT', 'Synthetic fragrance'],
    steps: [
      'Shake well.',
      'Hold 15 cm from the coat and apply 4–6 sprays, neck to tail.',
      'Massage through with your hands or a soft brush.',
      'Let it dry in 60–90 seconds. No rinsing.',
    ],
    goodToKnow: 'For between baths, not instead of them. Avoid the eyes. Mud and skin problems need a bath or a vet.',
    forWho: ['Busy weeks and monsoon days', 'Pets who dislike baths', 'Cats who won’t go near water', 'Travel'],
    faqs: [
      {
        q: 'Does it replace a bath?',
        a: 'No. It freshens the coat between baths. For mud, heavy dirt or skin problems, give a proper bath or see your vet.',
      },
      {
        q: 'Can I use it on my cat?',
        a: 'Yes. It is made for dogs and cats. Keep it away from the eyes and face.',
      },
      {
        q: 'How often can I use it?',
        a: 'Whenever the coat feels oily or smells stale between baths.',
      },
      {
        q: 'What does it smell like?',
        a: 'Hinoki cypress and fresh bamboo: quiet and clean, with no synthetic fragrance.',
      },
    ],
    closing: {
      headline: 'For the days between baths.',
      body: 'Free delivery across India in 3–5 days, and 7-day returns on unopened products.',
    },
    adKeywords: [
      'waterless dog shampoo',
      'dry shampoo for dogs',
      'no rinse dog shampoo',
      'dry bath for dogs',
      'cat dry shampoo',
      'waterless shampoo for cats',
    ],
  },
  {
    slug: 'paw-cleaner',
    market: 'in',
    productIds: ['paw-cleaner'],
    species: 'Dogs',
    size: '150 ml',
    metaTitle: 'Dog Paw Cleaner Foam, No Rinse | Furrytail',
    metaDescription:
      'Paw Cleaner: a no-rinse foam for after every walk. Amino acid cleansers, aloe, oat and calendula, with a cool spearmint and sea salt finish. 150 ml.',
    eyebrow: 'No rinse · After every walk',
    headline: 'Clean paws at the door, in thirty seconds.',
    subhead:
      'A no-rinse foam made for after every walk. It lifts road dust and grime, cares for the pads, and leaves a cool spearmint and sea salt freshness.',
    highlights: ['No rinse', 'Use after every walk', 'Amino acid cleansers', 'Probiotic preserved'],
    benefits: [
      {
        title: 'Made for every walk',
        body: 'A daily-use, no-rinse foam. The carton says it plainly: use after every walk.',
      },
      {
        title: 'Cares for the pads',
        body: 'Aloe vera, oat extract, calendula, witch hazel water, panthenol and allantoin alongside gentle amino acid cleansers.',
      },
      {
        title: 'Cool and fresh',
        body: 'Salt, baking soda and spearmint give a naturally cooling, fresh finish. No synthetic fragrance.',
      },
      {
        title: 'One pump, thirty seconds',
        body: 'Pump, massage between the pads and toes, wipe. Done before your dog reaches the sofa.',
      },
    ],
    formulaIn: ['Amino acid cleansers', 'Aloe vera & oat extract', 'Calendula & witch hazel', 'Panthenol & allantoin', 'Spearmint & sea salt'],
    formulaOut: ['Synthetic surfactants', 'Parabens', 'MIT', 'Synthetic fragrance'],
    steps: [
      'Pump a little foam onto each paw or a damp cloth.',
      'Massage across the pads and between the toes.',
      'Wipe clean with a damp cloth or towel. No rinsing.',
    ],
    goodToKnow: 'For dogs. For very muddy paws, rinse first. If irritation occurs, stop and consult your vet.',
    forWho: ['City walks', 'Apartment living', 'Dust, grime and monsoon days', 'Daily use'],
    faqs: [
      {
        q: 'Can I use it after every walk?',
        a: 'Yes. It is a no-rinse, daily-use formula made to be used after every walk.',
      },
      {
        q: 'What about very muddy paws?',
        a: 'Rinse the mud off first with water, then use the foam.',
      },
      {
        q: 'Can I use it on my cat?',
        a: 'No. Paw Cleaner is made for dogs.',
      },
      {
        q: 'Is it a foam or a gel?',
        a: 'A light foam that spreads between the pads without dripping, then wipes away clean.',
      },
    ],
    closing: {
      headline: 'The walk ends at the door. So does the dirt.',
      body: 'Free delivery across India in 3–5 days, and 7-day returns on unopened products.',
    },
    adKeywords: ['dog paw cleaner', 'paw cleaner for dogs', 'paw cleaning foam', 'dog paw wash', 'no rinse paw cleaner'],
  },
  {
    slug: 'refreshing-mist',
    market: 'in',
    productIds: ['refreshing-mist'],
    species: 'Dogs',
    size: '100 ml',
    metaTitle: 'Dog Perfume Spray: Yuzu & White Musk | Furrytail',
    metaDescription:
      'Refreshing Mist: a light, water-based dog perfume in Yuzu & White Musk. IFRA-compliant, no synthetic fragrance, made for daily wear. 3–5 sprays.',
    eyebrow: 'Water-based · Made for daily wear',
    headline: 'A light finish for a clean dog.',
    subhead:
      'Yuzu & White Musk in a fine, water-based mist. Three to five sprays, and your dog smells clean rather than perfumed.',
    highlights: ['Water-based', 'IFRA-compliant', 'No synthetic fragrance', 'Daily wear'],
    benefits: [
      {
        title: 'Made to be worn, not noticed',
        body: 'Bright yuzu on contact, settling into a warm white musk from ambrette seed that stays close to the coat.',
      },
      {
        title: 'Gentle for daily use',
        body: 'A leave-on formula with panthenol, betaine and aloe vera. No alcohol in harmful concentrations.',
      },
      {
        title: 'Nothing heavy',
        body: 'No synthetic fragrance, synthetic preservatives, parabens or heavy fragrance allergens.',
      },
      {
        title: 'For the moments that matter',
        body: 'Before guests arrive, after a car ride, before the evening cuddle on the sofa.',
      },
    ],
    formulaIn: ['Light water base', 'Yuzu', 'Ambrette seed musk', 'Panthenol, betaine & aloe vera'],
    formulaOut: ['Synthetic fragrance', 'Alcohol in harmful concentrations', 'Synthetic preservatives', 'Parabens', 'Heavy fragrance allergens'],
    steps: [
      'Hold 25 cm from a clean, dry coat.',
      'Apply 3–5 sprays over the back and flanks, away from the face.',
      'Let it settle. Don’t rub it in.',
    ],
    goodToKnow:
      'A fragrance, not an odour treatment: if a smell keeps coming back, check the ears, teeth and skin. For dogs only.',
    forWho: ['Clean dogs between baths', 'Daily wear', 'Owners who want a light scent', 'Before guests and car rides'],
    faqs: [
      {
        q: 'Is it safe to use every day?',
        a: 'Yes. It is a leave-on, IFRA-compliant formula made for daily use. Avoid the eyes and mouth, and stop if irritation occurs.',
      },
      {
        q: 'Will it cover a bad smell?',
        a: 'It freshens a clean coat. A smell that keeps coming back has a cause worth finding, such as the ears, teeth or skin.',
      },
      {
        q: 'Can I use it on my cat?',
        a: 'No. Refreshing Mist is made for dogs.',
      },
      {
        q: 'What does it smell like?',
        a: 'Bright citrus yuzu that settles into a soft, warm white musk close to the coat.',
      },
    ],
    closing: {
      headline: 'Clean, with a little something.',
      body: 'Free delivery across India in 3–5 days, and 7-day returns on unopened products.',
    },
    adKeywords: ['dog perfume', 'dog perfume spray', 'dog deodorant spray', 'dog cologne', 'long lasting dog perfume'],
  },
  {
    slug: 'anti-tick-flea-spray',
    market: 'in',
    productIds: ['anti-tick-flea-spray'],
    species: 'Dogs',
    size: '100 ml',
    metaTitle: 'Natural Anti-Tick Spray for Dogs | Furrytail Defense',
    metaDescription:
      'Defense: a plant-based anti-tick and flea spray for dogs with vetiver, hinoki cypress, eucalyptus and neem. No permethrin, pyrethroids, DEET or fipronil.',
    eyebrow: 'Plant-based · Before every walk',
    headline: 'Help keep ticks off, before every walk.',
    subhead:
      'A plant-based anti-tick and flea spray with vetiver, hinoki cypress, eucalyptus and neem. No permethrin, synthetic pyrethroids, DEET or fipronil.',
    highlights: ['No synthetic pesticides', 'Before every walk', 'Sensitive-skin, pH-balanced', 'Light vetiver scent'],
    benefits: [
      {
        title: 'Deter, before they climb on',
        body: 'Vetiver and hinoki cypress help deter ticks and fleas through scent, with eucalyptus and neem alongside.',
      },
      {
        title: 'Gentle enough for daily walks',
        body: 'A sensitive-skin, pH-balanced formulation on an aloe vera and glycerin base.',
      },
      {
        title: 'No synthetic pesticides',
        body: 'No permethrin, synthetic pyrethroids, DEET, fipronil or synthetic pesticides.',
      },
      {
        title: 'A scent you won’t mind',
        body: 'Light vetiver and cypress, not a chemical smell.',
      },
    ],
    formulaIn: ['Vetiver root oil', 'Hinoki cypress', 'Eucalyptus', 'Neem', 'Aloe vera & glycerin'],
    formulaOut: ['Permethrin', 'Synthetic pyrethroids', 'DEET', 'Fipronil', 'Synthetic pesticides'],
    steps: [
      'Shake well.',
      'Hold 20 cm from the coat and apply 6–8 sprays across the back, flanks and base of the tail.',
      'Avoid the eyes and mouth, and let it dry completely before the walk.',
      'Repeat before each walk in tick-active places.',
    ],
    goodToKnow:
      'A repellent, not a treatment: it does not kill or remove ticks already attached. Check your dog after walks and ask your vet about a preventive. For dogs only; ask your vet before using it on a puppy.',
    forWho: ['Daily walks in parks and gardens', 'Monsoon and summer', 'Owners avoiding synthetic pesticides', 'Alongside your vet’s preventive'],
    faqs: [
      {
        q: 'Does it kill ticks?',
        a: 'No. It is a plant-derived repellent that helps deter ticks before they climb on. Remove attached ticks carefully and see your vet for an infestation.',
      },
      {
        q: 'Can I use it every day?',
        a: 'Yes, before each walk in tick-active places. It is a sensitive-skin, pH-balanced formulation.',
      },
      {
        q: 'Can I use it with my vet’s tick treatment?',
        a: 'Many owners use a repellent alongside a vet-recommended preventive. Check with your vet for your dog.',
      },
      {
        q: 'Can I use it on my cat?',
        a: 'No. Defense is made for dogs.',
      },
    ],
    closing: {
      headline: 'For every walk between vet visits.',
      body: 'Free delivery across India in 3–5 days, and 7-day returns on unopened products.',
    },
    adKeywords: [
      'anti tick spray for dogs',
      'natural tick spray for dogs',
      'tick repellent for dogs',
      'natural tick repellent for dogs',
      'tick and flea spray for dogs',
    ],
  },
];

// ─── United States (sold on Amazon US) ──────────────────────────────────────
// US spelling and units. The buy button goes to the Amazon US listing set in
// AMAZON_US_URLS (src/lib/markets.ts). No Defense: tick and flea claims need
// EPA registration in the US (docs/us-launch-strategy.md, section 3).

const US_CLOSING_BODY = 'In the US, Furrytail is sold on Amazon.';

const US_PAGES: AdLanding[] = [
  {
    slug: 'gentle-daily-shampoo',
    market: 'us',
    productIds: GENTLE_DAILY_IDS,
    optionLabel: 'Three scents',
    optionNames: GENTLE_DAILY_NAMES,
    species: 'Dogs & cats',
    size: usVolume(250),
    metaTitle: 'Dog Shampoo That Smells Good for Days | Furrytail',
    metaDescription:
      'Sulfate-free, probiotic-preserved dog and cat shampoo for sensitive skin, with a fine fragrance that lasts up to 48 hours and no synthetic fragrance.',
    eyebrow: 'Sulfate-free · Dogs & cats',
    headline: 'The gentle shampoo that smells good for days.',
    subhead:
      'Sulfate-free, preserved with probiotics and made for sensitive skin. A fine, skin-close fragrance that lasts up to 48 hours, with no synthetic fragrance.',
    highlights: ['Sulfate & paraben free', 'Probiotic-preserved', 'Scent lasts up to 48 hours', 'Dogs & cats'],
    benefits: [
      {
        title: 'A scent that actually lasts',
        body: 'IFRA-compliant fine fragrance in three scents, made to stay close to the coat for up to 48 hours. Clean, never cloying.',
      },
      {
        title: 'Gentle enough for sensitive skin',
        body: 'Amino acid-derived cleansers, pH-balanced and formulated for sensitive skin, with veterinary input.',
      },
      {
        title: 'Preserved with probiotics',
        body: 'No parabens, MIT or synthetic preservatives. 99.5% natural origin (ISO 16128-2).',
      },
      {
        title: 'One bottle for dogs and cats',
        body: 'Made for both, and for puppies over 12 weeks. Ask your vet about younger puppies.',
      },
    ],
    formulaIn: [
      'Amino acid-derived cleansers',
      'Preserved with probiotics',
      'IFRA-compliant fragrance',
      '99.5% natural origin (ISO 16128-2)',
    ],
    formulaOut: ['Sulfates', 'Parabens', 'MIT', 'Synthetic preservatives', 'Synthetic fragrance'],
    steps: [
      'Brush the coat to lift loose hair.',
      'Wet the coat right down to the skin.',
      'Lather gently. Expect less foam than you’re used to.',
      'Two passes: the first lifts dirt, the second cleans the skin.',
      'Rinse until the water runs clear, then dry thoroughly.',
    ],
    goodToKnow: 'A gentle routine shampoo, not a medicated one. For itching, sores or hair loss, see your vet.',
    forWho: ['Dogs bathed every few weeks', 'Sensitive skin', 'Homes with dogs and cats', 'Anyone who loves a dog that smells good'],
    faqs: [
      {
        q: 'How long does the scent last?',
        a: 'The fragrance is made to stay close to the coat for up to 48 hours.',
      },
      {
        q: 'What are the three scents?',
        a: 'Santal & White Tea (warm and woody), Fig & Neroli (bright and fresh) and Violet Leaf & Muslin (soft and skin-close). Same formula in all three.',
      },
      {
        q: 'What does "preserved with probiotics" mean?',
        a: 'Instead of parabens or MIT, the formula is preserved with a probiotic ferment.',
      },
      {
        q: 'Why does it foam less?',
        a: 'Gentle amino acid cleansers make less lather than sulfates. Two passes give the best clean.',
      },
      {
        q: 'Where can I buy it in the US?',
        a: 'On Amazon US. Use the button on this page to go straight to the listing.',
      },
    ],
    closing: { headline: 'Gentle on skin. Lovely for days.', body: US_CLOSING_BODY },
    adKeywords: [
      'best smelling dog shampoo',
      'best smelling dog shampoo that lasts',
      'dog shampoo for sensitive skin that smells good',
      'sulfate free dog shampoo',
      'probiotic dog shampoo',
      'luxury dog shampoo',
      'dog and cat shampoo',
      'natural dog shampoo for sensitive skin',
    ],
  },
  {
    slug: 'dry-foam-shampoo',
    market: 'us',
    productIds: ['dry-foam-shampoo'],
    species: 'Dogs & cats',
    size: usVolume(100),
    metaTitle: 'Waterless Dog & Cat Shampoo Foam | Furrytail',
    metaDescription:
      'A no-rinse foam for dogs and cats that lifts surface oils and odor between baths. No water, no tub, dry in 60–90 seconds. No synthetic fragrance.',
    eyebrow: 'No rinse · Dogs & cats',
    headline: 'A bath without the bath.',
    subhead:
      'A waterless foam for dogs and cats that lifts surface oils and neutralizes odor between baths. Spray, massage in, dry in 60–90 seconds.',
    highlights: ['No water, no rinse', 'Dogs & cats', 'No synthetic fragrance', 'Probiotic-preserved'],
    benefits: [
      {
        title: 'Clean, not just scented',
        body: 'Absorbs surface oils and neutralizes odor, with a light conditioning finish from aloe vera, panthenol and glycerin.',
      },
      {
        title: 'No tub, no towel, no dryer',
        body: 'Cleaned by hand in a minute, which many pets who dislike baths find far easier.',
      },
      {
        title: 'Made to stay on',
        body: 'Leave-on safe, with no synthetic surfactants, parabens, MIT or synthetic fragrance.',
      },
      {
        title: 'For cats too',
        body: 'A quiet foam you can massage in by hand, for cats who won’t go near water.',
      },
    ],
    formulaIn: ['Aloe vera', 'Panthenol', 'Glycerin', 'Sodium bicarbonate', 'Hinoki cypress & bamboo'],
    formulaOut: ['Synthetic surfactants', 'Parabens', 'MIT', 'Synthetic fragrance'],
    steps: [
      'Shake well.',
      'Hold 6 inches (15 cm) from the coat and apply 4–6 sprays, neck to tail.',
      'Massage through with your hands or a soft brush.',
      'Let it dry in 60–90 seconds. No rinsing.',
    ],
    goodToKnow: 'For between baths, not instead of them. Avoid the eyes.',
    forWho: ['Busy weeks', 'Pets who dislike baths', 'Cats', 'Road trips and travel'],
    faqs: [
      { q: 'Does it replace a bath?', a: 'No. It freshens the coat between baths. Mud and skin problems need a real bath or a vet.' },
      { q: 'Can I use it on my cat?', a: 'Yes. It is made for dogs and cats. Keep it away from the eyes and face.' },
      { q: 'What does it smell like?', a: 'Hinoki cypress and fresh bamboo: quiet and clean, with no synthetic fragrance.' },
      { q: 'Where can I buy it in the US?', a: 'On Amazon US. Use the button on this page to go straight to the listing.' },
    ],
    closing: { headline: 'For the days between baths.', body: US_CLOSING_BODY },
    adKeywords: [
      'waterless dog shampoo',
      'waterless dog shampoo for sensitive skin',
      'no rinse dog shampoo foam',
      'dry shampoo for dogs',
      'dog and cat dry shampoo',
      'waterless shampoo for cats',
    ],
  },
  {
    slug: 'paw-cleaner',
    market: 'us',
    productIds: ['paw-cleaner'],
    species: 'Dogs',
    size: usVolume(150),
    metaTitle: 'No-Rinse Paw Wash for Dogs | Furrytail',
    metaDescription:
      'A no-rinse paw wash foam for after every walk: gentle amino acid cleansers, aloe, oat and calendula, with a cool spearmint and sea salt finish.',
    eyebrow: 'No rinse · After every walk',
    headline: 'Clean paws at the door, in thirty seconds.',
    subhead:
      'A no-rinse paw wash made for after every walk. It lifts sidewalk grime, cares for the pads and leaves a cool spearmint and sea salt freshness.',
    highlights: ['No rinse', 'After every walk', 'Gentle cleansers', 'Probiotic-preserved'],
    benefits: [
      {
        title: 'Made for every walk',
        body: 'A daily-use, no-rinse foam, designed to be used after every walk.',
      },
      {
        title: 'Cares for the pads',
        body: 'Aloe vera, oat extract, calendula, witch hazel, panthenol and allantoin alongside gentle amino acid cleansers.',
      },
      {
        title: 'Cool and fresh',
        body: 'Salt, baking soda and spearmint for a naturally cooling finish. No synthetic fragrance.',
      },
      {
        title: 'One pump, thirty seconds',
        body: 'Pump, massage between the pads and toes, wipe. Done before your dog reaches the couch.',
      },
    ],
    formulaIn: ['Amino acid cleansers', 'Aloe vera & oat extract', 'Calendula & witch hazel', 'Panthenol & allantoin', 'Spearmint & sea salt'],
    formulaOut: ['Synthetic surfactants', 'Parabens', 'MIT', 'Synthetic fragrance'],
    steps: [
      'Pump a little foam onto each paw or a damp cloth.',
      'Massage across the pads and between the toes.',
      'Wipe clean. No rinsing.',
    ],
    goodToKnow: 'For dogs. Rinse very muddy paws first. If irritation occurs, stop and consult your vet.',
    forWho: ['City walks', 'Apartment living', 'Rainy and muddy seasons', 'Daily use'],
    faqs: [
      { q: 'Can I use it after every walk?', a: 'Yes. It is a no-rinse, daily-use formula made for after every walk.' },
      { q: 'Can I use it on my cat?', a: 'No. Paw Cleaner is made for dogs.' },
      { q: 'Is it a foam or a gel?', a: 'A light foam that spreads between the pads without dripping, then wipes away clean.' },
      { q: 'Where can I buy it in the US?', a: 'On Amazon US. Use the button on this page to go straight to the listing.' },
    ],
    closing: { headline: 'The walk ends at the door. So does the dirt.', body: US_CLOSING_BODY },
    adKeywords: ['paw wash for dogs', 'dog paw cleaner', 'paw cleaner for dogs', 'paw shampoo for dogs', 'no rinse paw cleaner'],
  },
  {
    slug: 'refreshing-mist',
    market: 'us',
    productIds: ['refreshing-mist'],
    species: 'Dogs',
    size: usVolume(100),
    metaTitle: 'Dog Cologne for Sensitive Skin | Furrytail',
    metaDescription:
      'A light, water-based dog cologne in Yuzu & White Musk. IFRA-compliant, no synthetic fragrance, made for daily wear. Three to five sprays.',
    eyebrow: 'Water-based · Daily wear',
    headline: 'A light cologne for a clean dog.',
    subhead:
      'Yuzu & White Musk in a fine, water-based mist. Three to five sprays, and your dog smells clean rather than perfumed.',
    highlights: ['Water-based', 'IFRA-compliant', 'No synthetic fragrance', 'Daily wear'],
    benefits: [
      {
        title: 'Made to be worn, not noticed',
        body: 'Bright yuzu on contact, settling into a warm white musk from ambrette seed that stays close to the coat.',
      },
      {
        title: 'Gentle for daily use',
        body: 'A leave-on formula with panthenol, betaine and aloe vera, and no alcohol in harmful concentrations.',
      },
      {
        title: 'Nothing heavy',
        body: 'No synthetic fragrance, synthetic preservatives, parabens or heavy fragrance allergens.',
      },
      {
        title: 'For the moments that matter',
        body: 'Before guests, after the car, before the evening on the couch.',
      },
    ],
    formulaIn: ['Light water base', 'Yuzu', 'Ambrette seed musk', 'Panthenol, betaine & aloe vera'],
    formulaOut: ['Synthetic fragrance', 'Alcohol in harmful concentrations', 'Synthetic preservatives', 'Parabens', 'Heavy fragrance allergens'],
    steps: [
      'Hold 10 inches (25 cm) from a clean, dry coat.',
      'Apply 3–5 sprays over the back and flanks, away from the face.',
      'Let it settle. Don’t rub it in.',
    ],
    goodToKnow: 'A fragrance, not an odor treatment. For dogs only.',
    forWho: ['Clean dogs between baths', 'Daily wear', 'A light, grown-up scent', 'Before guests'],
    faqs: [
      { q: 'Is it safe to use every day?', a: 'It is a leave-on, IFRA-compliant formula made for daily use. Avoid the eyes and mouth, and stop if irritation occurs.' },
      { q: 'Can I use it on my cat?', a: 'No. Refreshing Mist is made for dogs.' },
      { q: 'What does it smell like?', a: 'Bright citrus yuzu that settles into a soft, warm white musk close to the coat.' },
      { q: 'Where can I buy it in the US?', a: 'On Amazon US. Use the button on this page to go straight to the listing.' },
    ],
    closing: { headline: 'Clean, with a little something.', body: US_CLOSING_BODY },
    adKeywords: ['dog cologne', 'dog cologne for sensitive skin', 'dog perfume spray', 'designer dog cologne', 'dog deodorizing spray for sensitive skin'],
  },
];

export const AD_LANDINGS: AdLanding[] = [...IN_PAGES, ...US_PAGES];

export function getAdLanding(market: Market, slug: string): AdLanding | undefined {
  return AD_LANDINGS.find((p) => p.market === market && p.slug === slug);
}

export function adLandingSlugs(market: Market): string[] {
  return AD_LANDINGS.filter((p) => p.market === market).map((p) => p.slug);
}
