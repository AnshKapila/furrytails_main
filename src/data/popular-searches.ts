// "Popular searches" row in the footer, on every page.
//
// Kept to ten. A long block of keyword links repeated on every page reads as
// keyword stuffing and spreads link equity thin, so this holds only the
// highest-intent commercial terms; journal articles are reached from /journal
// and from each other, not from here.
//
// Each term must link to the page that best answers it, and the anchor must
// describe that page (no "neem shampoo" pointing at one scent when all three
// contain neem).

export const POPULAR_SEARCHES: { term: string; href: string }[] = [
  { term: 'natural dog shampoo', href: '/dog-grooming' },
  { term: 'cat shampoo', href: '/cat-grooming' },
  { term: 'sulphate-free dog shampoo', href: '/products/gentle-daily-shampoo-santal-white-tea' },
  { term: 'waterless dog shampoo', href: '/products/dry-foam-shampoo' },
  { term: 'paw cleaner for dogs', href: '/products/paw-cleaner' },
  { term: 'natural tick spray for dogs', href: '/products/anti-tick-flea-spray' },
  { term: 'dog perfume spray', href: '/products/refreshing-mist' },
  { term: 'dog grooming kit', href: '/products/the-complete-ritual-santal-white-tea' },
  { term: 'dog travel essentials', href: '/travel-essentials' },
  { term: 'best dog shampoo in India', href: '/journal/best-dog-shampoo-in-india' },
];
