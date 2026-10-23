// ─────────────────────────────────────────────────────────────────────────────
// Furrytail — "Nothing your pet doesn't need." homepage content
// ─────────────────────────────────────────────────────────────────────────────
// Copy for the Nothing List homepage (approved 23 Oct 2026, drafted in
// marketing/homepage/nothing-list-homepage-draft.md). The classic homepage keeps
// reading src/data/home.ts, so switching back is one constant in app/page.tsx.
//
// Every list below is word for word from the product's mono carton, minus
// "Anything unsafe if licked" on Dry Foam and Paw Cleaner (no lick-safe
// promises). Probiotic and amino acid claims never go on the Mist or Defense.

export const nothingHero = {
  // Part of the homepage H1 - keep the search phrase in it.
  eyebrow: 'Natural grooming for dogs and cats',
  headline: "Nothing your pet doesn't need.",
  subline: '99.5% natural origin. Preserved with probiotics. Every ingredient listed by name.',
  primaryCta: 'Shop the range',
  primaryHref: '/shop',
  secondaryCta: 'See the Nothing List',
  secondaryHref: '#nothing-list',
  footnote: 'Free delivery across India · 7-day returns, we pay the return shipping',
};

export type NothingListEntry = {
  id: string;
  tab: string;
  note?: string;
  out: string[];
  closing: string;
  href: string;
};

export const nothingList = {
  eyebrow: 'Printed on every box',
  heading: 'The Nothing List.',
  intro: 'Every Furrytail box says what we left out. Here it is, product by product.',
  footer: 'Then we print everything that is in, by name, on the back.',
  footerCta: 'Read every ingredient list',
  footerHref: '/ingredients',
  articleCta: 'Why each one is on the list',
  articleHref: '/journal/the-nothing-list',
  entries: [
    {
      id: 'shampoo',
      tab: 'Gentle Daily Shampoo',
      note: 'All three scents',
      out: ['Sulphates', 'Parabens', 'MIT (Methylisothiazolinone)', 'Synthetic Preservatives', 'Synthetic Fragrance'],
      closing: "Nothing your pet doesn't need.",
      href: '/products/gentle-daily-shampoo-santal-white-tea',
    },
    {
      id: 'dry-foam',
      tab: 'Dry Foam Shampoo',
      out: ['Synthetic Surfactants', 'Parabens', 'MIT (Methylisothiazolinone)', 'Synthetic Fragrance'],
      closing: "Nothing your pet doesn't need.",
      href: '/products/dry-foam-shampoo',
    },
    {
      id: 'paw-cleaner',
      tab: 'Paw Cleaner',
      out: ['Synthetic Surfactants', 'Parabens', 'MIT (Methylisothiazolinone)', 'Synthetic Fragrance'],
      closing: "Nothing your dog doesn't need.",
      href: '/products/paw-cleaner',
    },
    {
      id: 'mist',
      tab: 'Refreshing Mist',
      out: [
        'Synthetic Fragrance',
        'Alcohol (in harmful concentrations)',
        'Synthetic Preservatives',
        'Parabens',
        'Heavy Fragrance Allergens',
      ],
      closing: "Nothing your dog doesn't need.",
      href: '/products/refreshing-mist',
    },
    {
      id: 'defense',
      tab: 'Anti-Tick & Flea Spray',
      out: ['Permethrin', 'Synthetic Pyrethroids', 'DEET', 'Fipronil', 'Synthetic Pesticides'],
      closing: "Nothing your dog doesn't need.",
      href: '/products/anti-tick-flea-spray',
    },
  ] satisfies NothingListEntry[],
};

export const whatsInInstead = {
  heading: "What's in instead.",
  items: [
    {
      title: 'Cleansed with amino acids.',
      body: 'Our shampoos, Dry Foam and Paw Cleaner clean with amino acid-derived surfactants instead of sulphates. Expect less lather and two passes. Soft, not stripped.',
    },
    {
      title: 'Preserved with probiotics.',
      body: 'A probiotic ferment, Leuconostoc/Radish Root Ferment Filtrate, keeps the formula stable instead of parabens or MIT.',
    },
    {
      title: 'Fragrance within IFRA limits.',
      body: 'Every scent is built within International Fragrance Association guidelines. Close to the coat, not filling the room.',
    },
    {
      title: 'Vet consulted.',
      body: 'Every formula. And no vet is paid to say so.',
    },
  ],
};

// The draft's "Ask us about the 0.5%" paragraph waits on the formulator naming
// the remaining ingredients. Until then this is the draft's fallback version.
export const naturalOrigin = {
  heading: "99.5% natural origin. Here's what that number means.",
  body: [
    "Every Furrytail formula has a Natural Origin Index of 99.5%, calculated under ISO 16128-2. It's a calculation standard, not a certification, and it measures where ingredients come from. It doesn't measure whether something is safe or better, and it doesn't mean there's nothing synthetic inside.",
  ],
  cta: 'Brand facts and the full comparison',
  href: '/brand-facts',
  howCta: 'How the number is calculated',
  howHref: '/journal/natural-origin-index-explained',
};

export const nothingBestSellers = {
  eyebrow: 'Where most people begin',
  heading: 'Start with the bath.',
  subheading: "Three scents, one formula. Nothing your pet doesn't need.",
};

// Per-pillar overrides on top of the pillars in home.ts. `listId` points at the
// Nothing List tab the pillar's "See the list" link opens.
export const nothingPillars: Record<string, { body?: string; badge?: string; listLine: string; listId: string }> = {
  ritual: {
    listLine: 'Leaves out 5 things.',
    listId: 'shampoo',
  },
  defense: {
    body: 'Vetiver & Cypress. Before every walk. Plant-based actives that help deter ticks and fleas, with no permethrin, DEET or fipronil, and a scent that belongs on a good shelf.',
    listLine: 'Leaves out 5 things.',
    listId: 'defense',
  },
  remedy: {
    // Dry Foam is for dogs and cats; the Paw Cleaner is dogs only.
    badge: 'Dry Foam: dogs & cats',
    listLine: 'Each leaves out 4 things.',
    listId: 'dry-foam',
  },
  refresh: {
    listLine: 'Leaves out 5 things.',
    listId: 'mist',
  },
};

export const nothingPhilosophyCloser = "So we started with a list of what doesn't belong, and built from there.";

// Facts from /shipping and the FAQ.
export const nothingToWorry = {
  heading: 'Nothing to worry about after you order, either.',
  items: [
    { title: 'Free delivery across India.', body: 'Every order, in 3–5 days.' },
    { title: 'Returns we pay for.', body: 'Unopened products, within 7 days of delivery.' },
    { title: 'Change of mind?', body: 'Cancel within 6 hours of ordering.' },
    { title: 'Damaged or wrong item?', body: 'We replace it.' },
    { title: 'No paid vet endorsements.', body: 'If a vet recommends us, they chose to.' },
  ],
  cta: 'Shipping, returns and cancellations',
  href: '/shipping',
};

export const nothingSignOff = 'Your standard. Now for your pet.';
