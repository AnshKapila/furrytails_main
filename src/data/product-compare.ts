// ── "Furrytail vs a typical ..." chart on product pages ─────────────────────
//
// Shown under the gallery on desktop and after the product info on mobile.
// The Furrytail column restates the mono carton (see product-ingredients
// memory); never add a claim the carton does not make, and never write
// "lick-safe". The other column names no brand: it describes what is common
// in the category, hedged with "often", so it stays true of the shelf as a
// whole rather than of any one product.

export type CompareRow = { label: string; ours: string; theirs: string };

export type ProductCompare = {
  /** Column heading for the other side, e.g. "Typical pet shampoo". */
  them: string;
  rows: CompareRow[];
};

const GENTLE_DAILY: ProductCompare = {
  them: 'Typical pet shampoo',
  rows: [
    { label: 'Cleansers', ours: 'Amino acid-derived', theirs: 'Often sulphates (SLS / SLES)' },
    { label: 'Preserved with', ours: 'Probiotics', theirs: 'Often parabens or MIT' },
    { label: 'Fragrance', ours: 'IFRA-compliant',theirs: 'Often synthetic fragrance' },
    { label: 'Natural origin', ours: '99.5% (ISO 16128-2)', theirs: 'Rarely stated' },
    { label: 'Skin', ours: 'pH-balanced, sensitive-skin formula', theirs: 'pH rarely stated' },
    { label: 'Made for', ours: 'Dogs and cats', theirs: 'Often dogs only' },
  ],
};

export const PRODUCT_COMPARE: Record<string, ProductCompare> = {
  'gentle-daily-shampoo-violet-leaf-muslin': GENTLE_DAILY,
  'gentle-daily-shampoo-fig-neroli': GENTLE_DAILY,
  'gentle-daily-shampoo-santal-white-tea': GENTLE_DAILY,
  'dry-foam-shampoo': {
    them: 'Typical waterless shampoo',
    rows: [
      { label: 'Rinse', ours: 'No rinse, leave-on', theirs: 'No rinse' },
      { label: 'Cleansers', ours: 'No synthetic surfactants', theirs: 'Often synthetic surfactants' },
      { label: 'Preserved with', ours: 'Probiotics', theirs: 'Often parabens or MIT' },
      { label: 'Fragrance', ours: 'Hinoki & bamboo, no synthetic fragrance', theirs: 'Often synthetic fragrance' },
      { label: 'Made for', ours: 'Dogs and cats', theirs: 'Often dogs only' },
    ],
  },
  'paw-cleaner': {
    them: 'Typical paw cleaner',
    rows: [
      { label: 'Cleansers', ours: 'Amino acid surfactants', theirs: 'Often synthetic surfactants' },
      { label: 'Preserved with', ours: 'Probiotics', theirs: 'Often parabens or MIT' },
      { label: 'Fragrance', ours: 'Spearmint & sea salt, no synthetic fragrance', theirs: 'Often synthetic fragrance' },
      { label: 'Use', ours: 'After every walk, no rinse', theirs: 'Often occasional use' },
    ],
  },
  'refreshing-mist': {
    them: 'Typical dog perfume',
    rows: [
      { label: 'Base', ours: 'Light water base', theirs: 'Often alcohol-heavy' },
      { label: 'Fragrance', ours: 'IFRA-compliant, no synthetic fragrance', theirs: 'Often synthetic fragrance' },
      { label: 'Allergens', ours: 'No heavy fragrance allergens', theirs: 'Rarely listed' },
      { label: 'Preservatives', ours: 'No parabens or synthetic preservatives', theirs: 'Often parabens' },
      { label: 'Wear', ours: 'Daily', theirs: 'Often occasional' },
    ],
  },
  'anti-tick-flea-spray': {
    them: 'Typical chemical tick spray',
    rows: [
      { label: 'Actives', ours: 'Vetiver, hinoki cypress, eucalyptus, neem', theirs: 'Often permethrin or fipronil' },
      { label: 'Synthetic pesticides', ours: 'None', theirs: 'Yes' },
      { label: 'DEET', ours: 'None', theirs: 'Sometimes' },
      { label: 'Skin', ours: 'pH-balanced, sensitive-skin formula', theirs: 'Not always stated' },
    ],
  },
};
