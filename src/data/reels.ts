// ── Customer video reels (homepage, below "In their words") ─────────────────
//
// Put each video in /public/reels/ as an .mp4 (H.264, portrait 9:16, ideally
// under ~4 MB and 15-30 s) plus a poster frame (.webp) shown before it plays.
// Only use clips the pet parent has given permission to repost.
//
// The section is hidden in production while this list is empty. `npm run dev`
// shows grey placeholder cards so the layout can be checked.

export type Reel = {
  /** e.g. "/reels/bruno-bath.mp4" */
  src: string;
  /** e.g. "/reels/bruno-bath.webp" - first frame, shown until the video loads. */
  poster?: string;
  /** Short line under the video, e.g. "Bruno's Sunday bath". */
  caption?: string;
  /** Instagram handle without @, linked to their profile if given. */
  handle?: string;
  /** Product featured in the clip, e.g. { name: 'Gentle Daily Shampoo', href: '/products/123' }. */
  product?: { name: string; href: string };
  /** false = product page gallery only, not the homepage strip. Defaults to true. */
  home?: boolean;
};

export const REELS_HEADING = {
  // No customer counts here unless order data backs them (and the founder note
  // below the fold says reviews are still to come). A number goes in only once
  // it can be shown - e.g. alongside real reviews with AggregateRating schema.
  heading: 'Real pets, real routines',
};

// Homepage order alternates dogs and cats where it can. Posters are
// hand-picked frames, not frame 0. Every reel also shows in the gallery of the
// product it is tagged with; `home: false` keeps it to that page only.
export const REELS: Reel[] = [
  {
    src: '/reels/shih-tzu-paws.mp4',
    poster: '/reels/shih-tzu-paws.webp',
    caption: 'Clean paws after every walk',
    product: { name: 'Paw Cleaner', href: '/products/paw-cleaner' },
  },
  {
    src: '/reels/persian-cat-bath.mp4',
    poster: '/reels/persian-cat-bath.webp',
    caption: 'Bath day, cat approved',
    product: { name: 'Gentle Daily Shampoo - Violet Leaf & Muslin', href: '/products/gentle-daily-shampoo-violet-leaf-muslin' },
  },
  {
    src: '/reels/gsd-mist.mp4',
    poster: '/reels/gsd-mist.webp',
    caption: 'My new signature scent',
    product: { name: 'Refreshing Mist', href: '/products/refreshing-mist' },
  },
  {
    src: '/reels/spitz-fig-bath.mp4',
    poster: '/reels/spitz-fig-bath.webp',
    caption: 'Gentle doesn’t have to shout',
    product: { name: 'Gentle Daily Shampoo - Fig & Neroli', href: '/products/gentle-daily-shampoo-fig-neroli' },
  },
  {
    src: '/reels/chow-santal-bath.mp4',
    poster: '/reels/chow-santal-bath.webp',
    caption: 'Fluffy, fresh and ready to ride',
    product: { name: 'Gentle Daily Shampoo - Santal & White Tea', href: '/products/gentle-daily-shampoo-santal-white-tea' },
  },
  {
    src: '/reels/snowfy-bath.mp4',
    poster: '/reels/snowfy-bath.webp',
    caption: 'Snowfy’s bath day',
    product: { name: 'Gentle Daily Shampoo - Violet Leaf & Muslin', href: '/products/gentle-daily-shampoo-violet-leaf-muslin' },
  },
  {
    src: '/reels/caspy-paws.mp4',
    poster: '/reels/caspy-paws.webp',
    caption: 'Caspy didn’t run away',
    product: { name: 'Paw Cleaner', href: '/products/paw-cleaner' },
  },

  // Product pages only
  {
    src: '/reels/cat-dry-foam.mp4',
    poster: '/reels/cat-dry-foam.webp',
    caption: 'A fresh coat, no bath needed',
    product: { name: 'Dry Foam Shampoo', href: '/products/dry-foam-shampoo' },
    home: false,
  },
  {
    src: '/reels/pom-paws.mp4',
    poster: '/reels/pom-paws.webp',
    caption: 'Muddy paws, sorted',
    product: { name: 'Paw Cleaner', href: '/products/paw-cleaner' },
    home: false,
  },
  {
    src: '/reels/tick-spray-walk.mp4',
    poster: '/reels/tick-spray-walk.webp',
    caption: 'Before every walk in the park',
    product: { name: 'Anti-Tick & Flea Spray', href: '/products/anti-tick-flea-spray' },
    home: false,
  },
  {
    src: '/reels/pom-mist.mp4',
    poster: '/reels/pom-mist.webp',
    caption: 'No more stinky days',
    product: { name: 'Refreshing Mist', href: '/products/refreshing-mist' },
    home: false,
  },
  {
    src: '/reels/lab-violet-bath.mp4',
    poster: '/reels/lab-violet-bath.webp',
    caption: 'Bath, then play',
    product: { name: 'Gentle Daily Shampoo - Violet Leaf & Muslin', href: '/products/gentle-daily-shampoo-violet-leaf-muslin' },
    home: false,
  },
  {
    src: '/reels/golden-paws.mp4',
    poster: '/reels/golden-paws.webp',
    caption: 'Paws, before and after',
    product: { name: 'Paw Cleaner', href: '/products/paw-cleaner' },
    home: false,
  },
  {
    src: '/reels/beagle-paws.mp4',
    poster: '/reels/beagle-paws.webp',
    caption: 'Paw cleaning day',
    product: { name: 'Paw Cleaner', href: '/products/paw-cleaner' },
    home: false,
  },
];
