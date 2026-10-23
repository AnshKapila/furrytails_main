import type { Metadata } from 'next';
import { getBaseUrl } from './site-url';

// Single source of truth for journal articles. The journal index, sitemap,
// per-article metadata, JSON-LD and the "Continue reading" / product-page
// cross-links all read from here, so a new article only needs an entry below
// plus its page.tsx.

// One spelling everywhere - search engines treat "Furry Tail" and "Furrytail" as
// different entities. Must match ORG_NAME in lib/seo.ts.
export const PUBLISHER_NAME = 'Furrytail';

// The people who write the journal. Shown as the byline on every article and
// emitted as Person authors in its BlogPosting JSON-LD.
export const ARTICLE_AUTHORS = [
  {
    name: 'Dr. Kopal Chandra',
    jobTitle: 'Veterinarian',
    role: 'Veterinarian & Professional Pet Care and Boarding Specialist',
  },
  {
    name: 'Dr. Santana Chaudhury',
    jobTitle: 'Senior Veterinarian',
    role: 'Senior Veterinarian & Animal Rescuer',
  },
] as const;
export const ARTICLE_BYLINE = `By ${ARTICLE_AUTHORS.map((a) => a.name).join(' & ')}`;

export interface JournalImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface JournalArticle {
  slug: string;
  /** Display title, as set in the H1 and journal cards. */
  title: string;
  /** <title> tag - written for search, kept under ~60 characters. */
  seoTitle: string;
  /** Meta description - kept within ~155 characters. */
  description: string;
  /** Longer teaser for the journal index card. */
  excerpt: string;
  /** Social share line. */
  ogDescription: string;
  /** Social share title, when it should differ from the display title. */
  ogTitle?: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  image: JournalImage;
  /** Optional different image for the journal index card. */
  cardImageSrc?: string;
  keywords: string[];
  /** Slugs of the articles to surface under "Continue reading", in order. */
  related: string[];
  /** Product slugs the article discusses; those product pages link back. */
  products: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "sulphate-free-dog-shampoo",
    title: "Sulphate-Free Dog Shampoo: Does It Matter?",
    seoTitle: "Sulphate-Free Dog Shampoo: Does It Matter? | Furrytail",
    description: "What sulphates do in dog shampoo, why a milder cleanser suits a dog’s skin, how to spot SLS and SLES on a label, and why sulphate-free isn’t the whole story.",
    excerpt: "“Sulphate-free” is on more and more pet shampoo labels. What sulphates actually do, why a milder cleanser can suit a dog’s skin, how to spot them on the back of the bottle, and why the word alone doesn’t make a shampoo gentle.",
    ogDescription: "What sulphates do in a dog shampoo, and why “sulphate-free” is only half the story.",
    category: "Ingredients",
    readTime: "6 min read",
    datePublished: "2026-10-23",
    dateModified: "2026-10-23",
    image: {
      src: "/images/journal/sulphate-free-dog-shampoo/main.webp",
      width: 1184,
      height: 864,
      alt: "A happy dog standing in a bathtub in a bright bathroom, ready for a gentle bath"
    },
    keywords: [
      "sulphate free dog shampoo",
      "sulfate free dog shampoo",
      "best sulfate free dog shampoo",
      "can i use sulfate free shampoo on my dog",
      "are sulphates bad for dogs",
      "SLS in dog shampoo",
      "sodium lauryl sulfate dogs",
      "sulphate and paraben free dog shampoo",
      "sulphate free cat shampoo"
    ],
    related: [
      "the-nothing-list",
      "what-we-found-in-most-pet-shampoos",
      "how-to-choose-a-dog-shampoo"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "gentle-daily-shampoo-fig-neroli",
      "gentle-daily-shampoo-violet-leaf-muslin"
    ]
  },
  {
    slug: "natural-origin-index-explained",
    title: "99.5% Natural Origin: How the Number Is Calculated.",
    seoTitle: "Natural Origin Index (ISO 16128) Explained | Furrytail",
    description: "What “99.5% natural origin” means: how ISO 16128 sorts ingredients, how the Natural Origin Index is calculated, why water matters, and what the number can’t tell you.",
    excerpt: "“99.5% natural origin” is printed on every Furrytail box. Here’s how a Natural Origin Index is worked out under ISO 16128, why water changes the number, and what a high score does and doesn’t tell you.",
    ogDescription: "How a Natural Origin Index is calculated, and what “99.5%” can and can’t tell you.",
    category: "Ingredients",
    readTime: "6 min read",
    datePublished: "2026-10-23",
    dateModified: "2026-10-23",
    image: {
      src: "/images/journal/natural-origin-index-explained/main.webp",
      width: 1184,
      height: 864,
      alt: "Botanical ingredients and small glass beakers arranged on a sunlit stone counter"
    },
    keywords: [
      "natural origin index",
      "iso 16128",
      "iso 16128-2 natural origin index",
      "what does 99.5% natural origin mean",
      "natural origin index calculation",
      "natural origin meaning",
      "derived natural ingredient",
      "natural vs natural origin",
      "natural origin pet shampoo"
    ],
    related: [
      "what-does-natural-mean-in-pet-care",
      "the-nothing-list",
      "reading-the-inci-list"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "paw-cleaner"
    ]
  },
  {
    slug: "the-nothing-list",
    title: "The Nothing List: What We Leave Out, and Why.",
    seoTitle: "The Nothing List: What We Leave Out and Why | Furrytail",
    description: "Sulphates, parabens, MIT, synthetic fragrance, permethrin, DEET: what each one is, why it isn’t in Furrytail grooming products, and what we use instead.",
    excerpt: "Every Furrytail box carries a list of what we left out. Here is each ingredient on it, what it does in a typical formula, why it isn’t in ours, and what we use instead.",
    ogDescription: "Every Furrytail box prints what we left out. Here’s every item on the list, and why.",
    category: "Ingredients",
    readTime: "7 min read",
    datePublished: "2026-10-23",
    dateModified: "2026-10-23",
    image: {
      src: "/images/journal/the-nothing-list/main.webp",
      width: 1184,
      height: 864,
      alt: "A dog and a cat resting together on a linen throw by a sunny window"
    },
    keywords: [
      "the nothing list",
      "paraben free dog shampoo",
      "sulphate free dog shampoo",
      "what is MIT in shampoo",
      "methylisothiazolinone in pet shampoo",
      "synthetic fragrance free dog shampoo",
      "permethrin free tick spray for dogs",
      "DEET free tick spray for dogs",
      "fipronil free tick spray"
    ],
    related: [
      "what-we-found-in-most-pet-shampoos",
      "reading-the-inci-list",
      "the-probiotic-question"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "paw-cleaner",
      "refreshing-mist",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: "best-dry-shampoo-for-cats-in-india",
    title: "Best Dry Shampoo for Cats in India (2026): 10 Waterless Picks Reviewed.",
    seoTitle: "Best Dry Shampoo for Cats in India (2026) | Furrytail",
    description: "The best dry shampoo for cats in India: 10 waterless foams and sprays reviewed, how to clean a cat without a bath, and how to use a dry shampoo on a cat.",
    excerpt: "Most cats hate water, and many never need a full bath. Ten waterless shampoos for cats sold in India, reviewed by what each is for, plus how to clean a cat without bathing it.",
    ogDescription: "Ten waterless shampoos for cats sold in India, and how to clean a cat without a bath.",
    category: "Cats",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-dry-shampoo-cats/main.webp",
      width: 1184,
      height: 864,
      alt: "A relaxed tabby cat being gently stroked by its owner on a sofa, with no water or tub in sight"
    },
    keywords: [
      "best dry shampoo for cats in india",
      "cat dry shampoo",
      "waterless shampoo for cats",
      "dry shampoo for cats",
      "how to clean a cat without bathing",
      "cat dry shampoo how to use",
      "no rinse cat shampoo",
      "dry bath for cats",
      "waterless shampoo for cats and dogs",
      "dry shampoo for persian cat"
    ],
    related: [
      "best-cat-shampoo-in-india",
      "can-you-bathe-a-cat",
      "why-does-my-cat-smell-bad"
    ],
    products: [
      "dry-foam-shampoo",
      "gentle-daily-shampoo-violet-leaf-muslin"
    ]
  },
  {
    slug: "can-i-use-dog-shampoo-on-my-cat",
    title: "Can I Use Dog Shampoo on My Cat? What’s Safe and What Isn’t.",
    seoTitle: "Can I Use Dog Shampoo on My Cat? | Furrytail",
    description: "Can you use dog shampoo on a cat? Only if the label says it’s for cats. Why dog flea and tick products can be dangerous for cats, and shampoos that suit both.",
    excerpt: "In a home with a dog and a cat, it’s tempting to use one bottle for both. Sometimes that’s fine. Sometimes it’s dangerous. How to tell the difference, and what to do if you’ve already used a dog product on your cat.",
    ogDescription: "One shampoo for your dog and cat? Here’s when it’s fine, and when it’s dangerous.",
    category: "Cats",
    readTime: "6 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/dog-shampoo-on-cat/main.webp",
      width: 1184,
      height: 864,
      alt: "A dog and a cat resting side by side on a soft rug in a bright Indian living room"
    },
    keywords: [
      "can i use dog shampoo on cats",
      "can i use dog shampoo on my cat",
      "can i use puppy shampoo on cats",
      "can i use dog flea shampoo on cats",
      "can i use dog tick shampoo on cats",
      "shampoo for cats and dogs",
      "is dog shampoo safe for cats",
      "permethrin cats",
      "dog and cat shampoo"
    ],
    related: [
      "best-cat-shampoo-in-india",
      "can-you-bathe-a-cat",
      "can-i-use-human-shampoo-on-my-dog"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "why-does-my-cat-smell-bad",
    title: "Why Does My Cat Smell Bad? Causes and What Helps.",
    seoTitle: "Why Does My Cat Smell Bad? Causes & Fixes | Furrytail",
    description: "Why does my cat smell bad? Common causes, from a dirty bottom and bad breath to ears, skin and a cat that can’t groom, what helps, and when to see a vet.",
    excerpt: "A healthy cat barely smells at all, so a smelly cat is telling you something. The common causes of cat odour, from the bottom and the mouth to the ears and coat, what helps at home, and when a smell means a vet visit.",
    ogDescription: "A healthy cat barely smells. Here’s what a smelly cat is telling you.",
    category: "Cats",
    readTime: "7 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/why-cat-smells/main.webp",
      width: 1184,
      height: 864,
      alt: "A long-haired cat sitting on a windowsill while its owner gently checks its coat"
    },
    keywords: [
      "why does my cat smell bad",
      "cat smells bad",
      "cat smell",
      "cat smells bad all of a sudden",
      "cat smells bad after pooping",
      "cat smells bad after bath",
      "cat smells bad when scared",
      "cat smells bad after fight",
      "cat odor",
      "how to make my cat smell good",
      "cat smell remover"
    ],
    related: [
      "best-dry-shampoo-for-cats-in-india",
      "cat-dandruff-and-greasy-fur",
      "can-you-bathe-a-cat"
    ],
    products: [
      "dry-foam-shampoo",
      "gentle-daily-shampoo-violet-leaf-muslin"
    ]
  },
  {
    slug: "cat-dandruff-and-greasy-fur",
    title: "Cat Dandruff, Greasy and Matted Fur: Causes and Grooming Help.",
    seoTitle: "Cat Dandruff & Greasy Fur: Causes & Care | Furrytail",
    description: "Why does my cat have dandruff, greasy or matted fur? Common causes, dandruff vs flea dirt, grooming that helps, handling mats safely, and when to see a vet.",
    excerpt: "White flakes on the back, a greasy patch by the tail, a coat that looks dirty or clumped: what a cat’s coat is telling you, how to help at home, and when it’s a job for the vet.",
    ogDescription: "Flakes, grease and mats are your cat’s coat talking. Here’s what it’s saying.",
    category: "Cats",
    readTime: "7 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/cat-dandruff-greasy-fur/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman gently combing the back of a relaxed short-haired cat lying on a cushion"
    },
    keywords: [
      "cat dandruff",
      "cat dandruff causes",
      "cat dandruff treatment at home",
      "cat dandruff on back",
      "cat greasy fur",
      "cat greasy fur on back",
      "cat matted fur",
      "cat matted fur removal",
      "cat dandruff vs flea eggs",
      "why does my cat look dirty",
      "cat dandruff shampoo"
    ],
    related: [
      "why-does-my-cat-smell-bad",
      "persian-cat-grooming-at-home",
      "cat-hair-fall-vs-shedding"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "cat-hair-fall-vs-shedding",
    title: "Cat Hair Fall vs Shedding: What’s Normal and What Isn’t.",
    seoTitle: "Cat Hair Fall vs Shedding: What's Normal | Furrytail",
    description: "Is your cat’s hair fall normal shedding or a problem? Shedding in India, signs that need a vet, what helps at home, and whether a shampoo can stop hair fall.",
    excerpt: "Cat hair on the sofa, the bed and your clothes? Most of it is normal shedding. How to tell shedding from real hair loss, why Indian cats shed year-round, what helps at home, and when to see a vet.",
    ogDescription: "Most cat hair on your sofa is normal shedding. Here’s how to spot the hair loss that isn’t.",
    category: "Cats",
    readTime: "7 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/cat-hair-fall/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman gently brushing a fluffy Persian cat on her lap in a bright living room"
    },
    keywords: [
      "cat hair fall",
      "cat hair fall reason",
      "cat shedding",
      "cat shedding a lot",
      "cat shedding season",
      "cat hair fall solution at home",
      "cat hair fall shampoo",
      "persian cat hair fall",
      "cat losing hair in patches",
      "cat hair fall control",
      "cat shedding a lot in summer"
    ],
    related: [
      "cat-dandruff-and-greasy-fur",
      "persian-cat-grooming-at-home",
      "best-cat-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "best-shampoo-for-shih-tzu-in-india",
    title: "Best Shampoo for Shih Tzu in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Shampoo for Shih Tzu in India (2026) | Furrytail",
    description: "The best shampoo for Shih Tzu in India, for puppies and adults: 10 picks for long coats, tangles and sensitive skin, and how to bathe a Shih Tzu without mats.",
    excerpt: "A Shih Tzu’s long, fine coat and sensitive skin need a gentler shampoo than most dogs, and more often. Ten shampoos sold in India, reviewed for long coats, tangles, puppies and sensitive skin.",
    ogDescription: "Ten shampoos for Shih Tzus sold in India, and what a long, silky coat really needs.",
    category: "Breeds",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-shampoo-shih-tzu/main.webp",
      width: 1184,
      height: 864,
      alt: "A freshly groomed Shih Tzu with a long, silky coat sitting on a cream rug in a bright living room"
    },
    keywords: [
      "best shampoo for shih tzu in india",
      "best shampoo for shih tzu",
      "shih tzu shampoo",
      "best shampoo for shih tzu puppy",
      "shih tzu shampoo and conditioner",
      "shih tzu shampoo for sensitive skin",
      "best shampoo for shih tzu puppy india",
      "what shampoo to use on shih tzu",
      "shih tzu dry skin shampoo"
    ],
    related: [
      "shih-tzu-grooming-at-home",
      "best-puppy-shampoo-in-india",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "gentle-daily-shampoo-fig-neroli",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "best-shampoo-for-labrador-in-india",
    title: "Best Shampoo for Labrador in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Shampoo for Labrador in India (2026) | Furrytail",
    description: "The best shampoo for Labrador in India: 10 picks for shedding, smell, ticks and puppies, plus how often to bathe a Lab and why its coat needs a gentle wash.",
    excerpt: "A Labrador’s oily, water-resistant double coat sheds, smells and picks up ticks, and the wrong shampoo makes all three worse. Ten shampoos sold in India, reviewed for what a Lab really needs.",
    ogDescription: "Ten shampoos for Labradors sold in India, and why a Lab’s coat needs a gentle wash.",
    category: "Breeds",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-shampoo-labrador/main.webp",
      width: 1184,
      height: 864,
      alt: "A happy yellow Labrador sitting on a cool stone floor in a bright Indian home after a bath"
    },
    keywords: [
      "best shampoo for labrador in india",
      "labrador shampoo",
      "best shampoo for labrador puppy in india",
      "best shampoo for labrador hair fall",
      "best shampoo for smelly labrador",
      "labrador shampoo and conditioner",
      "dog shampoo for labrador",
      "labrador deshedding shampoo"
    ],
    related: [
      "labrador-grooming-at-home",
      "dog-hair-fall-vs-shedding",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: "best-shampoo-for-golden-retriever-in-india",
    title: "Best Shampoo for Golden Retriever in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Shampoo for Golden Retriever in India | Furrytail",
    description: "The best shampoo for Golden Retriever in India: 10 picks for long feathered coats, shedding, tangles and puppies, plus how to bathe and dry a Golden properly.",
    excerpt: "A Golden Retriever’s long, feathered double coat sheds, tangles and holds water, and the Indian climate makes all three harder. Ten shampoos sold in India, reviewed for what a Golden really needs.",
    ogDescription: "Ten shampoos for Golden Retrievers sold in India, and how to keep a feathered coat healthy in the heat.",
    category: "Breeds",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-shampoo-golden-retriever/main.webp",
      width: 1184,
      height: 864,
      alt: "A Golden Retriever with a clean, flowing coat lying on a sunlit veranda of an Indian home"
    },
    keywords: [
      "best shampoo for golden retriever in india",
      "best shampoo for golden retriever",
      "golden retriever shampoo",
      "best shampoo for golden retriever puppy in india",
      "shampoo for golden retriever hair",
      "golden retriever shampoo and conditioner",
      "best shampoo for golden retriever with skin allergies",
      "dog shampoo for golden retriever"
    ],
    related: [
      "golden-retriever-grooming-at-home",
      "how-to-dry-a-dog-after-a-bath",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-fig-neroli",
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "best-shampoo-for-german-shepherd-in-india",
    title: "Best Shampoo for German Shepherd in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Shampoo for German Shepherd in India | Furrytail",
    description: "The best shampoo for German Shepherd in India: 10 picks for a thick double coat, shedding, ticks and puppies, plus how often to bathe a GSD and how to dry it.",
    excerpt: "A German Shepherd’s thick double coat sheds heavily, hides ticks and takes hours to dry in Indian humidity. Ten shampoos sold in India, reviewed for what a GSD really needs.",
    ogDescription: "Ten shampoos for German Shepherds sold in India, and why a GSD needs fewer, better baths.",
    category: "Breeds",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-shampoo-german-shepherd/main.webp",
      width: 1184,
      height: 864,
      alt: "An alert German Shepherd standing on a lawn outside an Indian home in warm evening light"
    },
    keywords: [
      "best shampoo for german shepherd in india",
      "german shepherd shampoo",
      "best shampoo for german shepherd puppy",
      "best shampoo for german shepherd double coat",
      "dog shampoo for german shepherd",
      "german shepherd hair fall shampoo",
      "best shampoo for german shepherd dry skin"
    ],
    related: [
      "german-shepherd-grooming-at-home",
      "dog-hair-fall-vs-shedding",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: "best-puppy-shampoo-in-india",
    title: "Best Puppy Shampoo in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Puppy Shampoo in India (2026): 10 Picks | Furrytail",
    description: "The best puppy shampoo in India: 10 gentle, tear-free and mild picks, when a puppy can have its first bath, and how to make it a good experience.",
    excerpt: "A puppy’s skin is thinner and more sensitive than an adult dog’s, and its first baths shape how it feels about grooming for life. Ten puppy shampoos sold in India, reviewed for gentleness, plus when and how to give the first bath.",
    ogDescription: "Ten puppy shampoos sold in India, and how to make the first bath a good one.",
    category: "Care",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-puppy-shampoo/main.webp",
      width: 1184,
      height: 864,
      alt: "A small fluffy puppy wrapped in a soft cream towel after its first bath, held gently in its owner’s arms"
    },
    keywords: [
      "best puppy shampoo in india",
      "best shampoo for puppies",
      "puppy shampoo best",
      "tear free puppy shampoo",
      "puppy shampoo for sensitive skin",
      "puppy shampoo and conditioner",
      "best shampoo for puppy first bath",
      "when can i bathe my puppy",
      "mild shampoo for puppies"
    ],
    related: [
      "puppy-first-bath-and-grooming-basics",
      "best-shampoo-for-shih-tzu-in-india",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "gentle-daily-shampoo-santal-white-tea",
      "gentle-daily-shampoo-fig-neroli"
    ]
  },
  {
    slug: "how-to-remove-ticks-from-a-dog",
    title: "How to Remove Ticks From a Dog at Home (and Keep Them Out of Your House).",
    seoTitle: "How to Remove Ticks From a Dog at Home | Furrytail",
    description: "How to remove ticks from a dog at home, safely and completely: the right tool, what never to do, ticks in ears and paws, getting rid of ticks in your house.",
    excerpt: "Found a tick on your dog? How to remove it properly at home, what never to do, how to deal with ticks in the ears and between the toes, and how to clear ticks out of your house so they don’t come back.",
    ogDescription: "The right way to remove a tick from your dog, and how to stop them coming back into your home.",
    category: "Care",
    readTime: "9 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/how-to-remove-ticks/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman carefully checking her calm indie dog’s neck for ticks while sitting together on a balcony"
    },
    keywords: [
      "how to remove ticks from dog",
      "how to remove ticks from dog at home",
      "how to remove ticks from dogs permanently",
      "how to remove ticks from dog ears",
      "ticks in house",
      "how to get rid of ticks in house",
      "how to remove ticks from dog naturally",
      "ticks on dogs",
      "street dog ticks",
      "how to remove tick head from dog"
    ],
    related: [
      "ticks-fleas-and-the-indian-dog",
      "best-anti-tick-spray-for-dogs-in-india",
      "natural-tick-repellents-for-dogs"
    ],
    products: [
      "anti-tick-flea-spray",
      "paw-cleaner",
      "gentle-daily-shampoo-santal-white-tea"
    ]
  },
  {
    slug: "best-dry-shampoo-for-dogs-in-india",
    title: "Best Dry Shampoo for Dogs in India (2026): 10 Waterless Picks Reviewed.",
    seoTitle: "Best Dry Shampoo for Dogs in India (2026) | Furrytail",
    description: "The best dry shampoo for dogs in India: 10 waterless foams and sprays reviewed by job, when a dry bath works, when it doesn’t, and how to use one properly.",
    excerpt: "Foam or spray? Ten waterless dry shampoos for dogs sold in India, reviewed by what each is really for, plus when a dry bath does the job and when only water will.",
    ogDescription: "Ten waterless shampoos for dogs sold in India, and how to tell a good dry bath from a scented spray.",
    category: "Care",
    readTime: "9 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-dry-shampoo/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman massaging a light foam into the back of a relaxed Shih Tzu on a sofa, with no water or tub in sight"
    },
    keywords: [
      "best dry shampoo for dogs in india",
      "dry shampoo for dogs",
      "waterless shampoo for dogs",
      "dog dry bath",
      "no rinse dog shampoo",
      "waterless dog shampoo india",
      "dry bath for dogs",
      "dry shampoo for dogs and cats",
      "dog foam shampoo",
      "dry shampoo for puppies"
    ],
    related: [
      "dry-bath-vs-wet-bath-for-dogs",
      "travelling-with-your-pet-waterless-essentials",
      "best-dog-shampoo-in-india"
    ],
    products: [
      "dry-foam-shampoo",
      "gentle-daily-shampoo-santal-white-tea",
      "paw-cleaner"
    ]
  },
  {
    slug: "best-cat-shampoo-in-india",
    title: "Best Cat Shampoo in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Cat Shampoo in India (2026): 10 Picks | Furrytail",
    description: "The best cat shampoo in India: 10 picks for Persians, white coats, kittens, itchy skin and water-shy cats, plus how often to bathe cats and what to avoid.",
    excerpt: "Most cats rarely need a bath, but when they do, the shampoo matters. Ten cat shampoos sold in India, reviewed by what each is for, plus the mistakes that turn bath day into a battle.",
    ogDescription: "Ten cat shampoos sold in India, and what to look for when your cat really does need a bath.",
    category: "Care",
    readTime: "9 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-cat-shampoo/main.webp",
      width: 1184,
      height: 864,
      alt: "A fluffy white Persian cat wrapped in a soft cream towel after a bath, sitting calmly on a bed"
    },
    keywords: [
      "best cat shampoo in india",
      "cat shampoo",
      "best shampoo for cats",
      "cat shampoo for persian cat",
      "kitten shampoo",
      "shampoo for cats and dogs",
      "gentle cat shampoo",
      "cat dry shampoo",
      "waterless shampoo for cats",
      "natural cat shampoo india"
    ],
    related: [
      "best-dry-shampoo-for-cats-in-india",
      "can-i-use-dog-shampoo-on-my-cat",
      "can-you-bathe-a-cat"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "best-anti-tick-spray-for-dogs-in-india",
    title: "Best Anti-Tick and Flea Spray for Dogs in India (2026): 10 Picks Reviewed.",
    seoTitle: "Best Anti-Tick Spray for Dogs in India (2026) | Furrytail",
    description: "The best anti-tick and flea spray for dogs in India: fipronil sprays vs natural repellents, 10 picks reviewed, and how to keep ticks off your dog all year.",
    excerpt: "Fipronil spray or natural repellent? Ten anti-tick and flea sprays sold in India, reviewed by the job each does, plus what actually keeps ticks off an Indian dog through the monsoon.",
    ogDescription: "Ten anti-tick sprays sold in India, and the difference between killing ticks and keeping them away.",
    category: "Care",
    readTime: "10 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-anti-tick-spray/main.webp",
      width: 1184,
      height: 864,
      alt: "A young woman and her Labrador setting off on a walk along a green, grassy park path after the rain"
    },
    keywords: [
      "best anti tick spray for dogs in india",
      "anti tick spray for dogs",
      "best tick and flea spray for dogs",
      "tick spray for dogs",
      "natural tick spray for dogs",
      "fipronil spray for dogs",
      "flea spray for dogs",
      "tick repellent spray for dogs",
      "tick and flea spray for dogs india",
      "best tick repellent for dogs"
    ],
    related: [
      "ticks-fleas-and-the-indian-dog",
      "natural-tick-repellents-for-dogs",
      "vetiver-and-cypress-scent-notes"
    ],
    products: [
      "anti-tick-flea-spray",
      "paw-cleaner",
      "gentle-daily-shampoo-santal-white-tea"
    ]
  },
  {
    slug: "best-dog-paw-cleaner-in-india",
    title: "Best Dog Paw Cleaner in India (2026): 10 Picks Compared.",
    seoTitle: "Best Dog Paw Cleaner in India (2026) | Furrytail",
    description: "The best dog paw cleaner in India: no-rinse foams, paw washer cups, wipes and balms reviewed by job, with how to clean paws after a walk.",
    excerpt: "Foam, cup, wipe or balm? Ten dog paw cleaners from Amazon, Flipkart, Supertails and Indian pet stores, reviewed by what each is really for, plus a two-minute post-walk routine.",
    ogDescription: "Ten dog paw cleaners sold in India, matched to the job each one does best.",
    category: "Care",
    readTime: "8 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-dog-paw-cleaner/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman wiping her dog’s front paw with a soft towel on a doormat at the front door of an Indian apartment"
    },
    keywords: [
      "best dog paw cleaner in india",
      "dog paw cleaner",
      "paw cleaner for dogs",
      "dog paw washer",
      "paw washer cup",
      "paw cleaning foam",
      "no rinse paw cleaner",
      "dog paw wipes",
      "muddy paw cleaner",
      "paw balm for dogs"
    ],
    related: [
      "paw-cleaner-for-dogs-post-walk-paw-care",
      "why-is-my-dog-licking-its-paws",
      "the-monsoon-ritual"
    ],
    products: [
      "paw-cleaner",
      "anti-tick-flea-spray",
      "refreshing-mist"
    ]
  },
  {
    slug: "best-dog-deodorant-spray-in-india",
    title: "Best Dog Deodorant Spray in India (2026): 10 Picks Compared.",
    seoTitle: "Best Dog Deodorant Spray in India (2026) | Furrytail",
    description: "The best dog deodorant spray in India: 10 dog perfumes, colognes and no-rinse sprays reviewed by job, and why a spray won’t fix a smelly dog.",
    excerpt: "Ten dog deodorant sprays from Amazon, Flipkart and Indian pet stores, reviewed by the job each does, plus why no spray fixes a smelly dog and the one we’d use every day.",
    ogDescription: "Ten dog deodorant sprays from India’s pet stores, matched to the job each one does best.",
    category: "Care",
    readTime: "9 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-dog-deodorant/main.webp",
      width: 1184,
      height: 864,
      alt: "A clean, fluffy Indian Spitz sitting on a sofa beside its smiling owner in a bright living room"
    },
    keywords: [
      "best dog deodorant spray in india",
      "dog deodorant spray",
      "best dog perfume india",
      "dog perfume spray",
      "dog body spray",
      "long lasting dog perfume",
      "dog cologne",
      "pet deodorizer spray",
      "dog smell remover spray",
      "alcohol free dog perfume"
    ],
    related: [
      "is-dog-perfume-safe",
      "why-your-dog-still-smells-after-a-bath",
      "how-to-get-rid-of-dog-smell-in-house"
    ],
    products: [
      "refreshing-mist",
      "dry-foam-shampoo",
      "gentle-daily-shampoo-santal-white-tea"
    ]
  },
  {
    slug: "best-dog-shampoo-in-india",
    title: "Best Dog Shampoo in India (2026): 10 Picks for Every Need.",
    seoTitle: "Best Dog Shampoo in India (2026): Top Picks | Furrytail",
    description: "The best dog shampoo in India for every need: daily baths, sensitive skin, ticks, itching, shedding and waterless. 10 picks reviewed, and the one we’d choose.",
    excerpt: "The best dog shampoo in India depends on the job: a gentle daily wash, a tick shampoo, an itch soother or a no-rinse foam. Ten picks from India’s best-seller lists, what each is really for, and the one we’d keep at home.",
    ogDescription: "Ten dog shampoos from India’s best-seller lists, matched to the job each one does best.",
    category: "Ingredients",
    readTime: "9 min read",
    datePublished: "2026-10-18",
    dateModified: "2026-10-18",
    image: {
      src: "/images/journal/best-dog-shampoo/main.webp",
      width: 1184,
      height: 864,
      alt: "A happy golden indie dog wrapped in a cream towel after a bath, sitting on a bathroom floor in a bright Indian home"
    },
    keywords: [
      "best dog shampoo in india",
      "best shampoo for dogs in india",
      "best dog shampoo for sensitive skin",
      "best anti tick shampoo for dogs",
      "best natural dog shampoo india",
      "sulphate free dog shampoo",
      "best dog shampoo for itching",
      "best dog shampoo for shedding",
      "best dry shampoo for dogs"
    ],
    related: [
      "how-to-choose-a-dog-shampoo",
      "can-i-use-human-shampoo-on-my-dog",
      "how-often-should-you-bathe-your-dog"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "gentle-daily-shampoo-violet-leaf-muslin",
      "gentle-daily-shampoo-fig-neroli",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "calm-grooming-for-anxious-pets",
    title: "Calm Grooming: How to Make Bath Time Easier for an Anxious Pet.",
    seoTitle: "Calming Bath Time for Anxious Dogs & Cats | Furrytail",
    description: "Looking for calming products for your dog or cat? How to make grooming calmer: mild scents, a gentle routine, signs of stress, and when anxiety needs a vet.",
    excerpt: "Many people searching for a calming product really want a calmer bath day. How scent, handling and routine make grooming less stressful for dogs and cats, and when anxiety is a job for your vet.",
    ogDescription: "A calmer bath day starts with a gentler scent and a slower routine.",
    category: "Care",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/calm-grooming/main.webp",
      width: 1184,
      height: 864,
      alt: "A relaxed dog lying with its head on its owner’s lap on a soft towel, eyes half closed, in a quiet sunlit room"
    },
    keywords: [
      "calming products for dogs",
      "calming shampoo for dogs",
      "how to calm a dog during a bath",
      "calming products for cats",
      "dog anxiety bath time",
      "calming scent for dogs",
      "mild fragrance dog shampoo",
      "dog scared of bath"
    ],
    related: [
      "puppy-first-bath-and-grooming-basics",
      "violet-leaf-and-muslin-scent-notes",
      "diwali-pet-safety-tips"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "refreshing-mist"
    ]
  },
  {
    slug: "fig-and-neroli-scent-notes",
    title: "Fig & Neroli: The Story Behind the Scent.",
    seoTitle: "Fig & Neroli Dog Shampoo: The Scent Notes | Furrytail",
    description: "What fig and neroli are, how neroli oil is made from bitter orange blossom, and why the pair makes a fresh, green dog and cat shampoo that stays gentle.",
    excerpt: "Green fig and orange blossom: what each note is, how neroli oil is distilled from the flowers of the bitter orange tree, how the two work together, and what the scent is like on a freshly washed coat.",
    ogDescription: "Green fig and bitter orange blossom: the fresh, bright scent behind our Fig & Neroli shampoo.",
    category: "Fragrance",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/fig-neroli/main.webp",
      width: 1184,
      height: 864,
      alt: "Fresh split figs and white orange blossoms on a travertine surface in soft morning light"
    },
    keywords: [
      "fig and neroli",
      "neroli oil",
      "what does neroli smell like",
      "fig fragrance",
      "dog shampoo with a nice smell",
      "fresh smelling dog shampoo",
      "citrus dog shampoo",
      "bitter orange blossom"
    ],
    related: [
      "santal-a-primer",
      "violet-leaf-and-muslin-scent-notes",
      "how-to-choose-a-dog-shampoo"
    ],
    products: [
      "gentle-daily-shampoo-fig-neroli",
      "the-complete-ritual-fig-neroli",
      "bath-ritual-trio"
    ]
  },
  {
    slug: "violet-leaf-and-muslin-scent-notes",
    title: "Violet Leaf & Muslin: A Softer Kind of Clean.",
    seoTitle: "Violet Leaf & Muslin Dog Shampoo: Scent Notes | Furrytail",
    description: "Why violet leaf smells green, not sweet, what a muslin note brings, and how the pair makes a soft, clean-laundry scent for a dog and cat shampoo.",
    excerpt: "Violet leaf smells nothing like the sweet violet sweets of childhood. What the leaf really smells like, what a muslin note adds, and why this is our quietest, most comforting scent.",
    ogDescription: "Green violet leaf and soft muslin: a clean-laundry scent for bath day.",
    category: "Fragrance",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/violet-leaf-muslin/main.webp",
      width: 1184,
      height: 864,
      alt: "Heart-shaped violet leaves and small purple violets resting on folded white muslin cloth"
    },
    keywords: [
      "violet leaf scent",
      "violet leaf fragrance",
      "what does violet leaf smell like",
      "violet leaf vs violet flower",
      "clean laundry scent",
      "soft smelling dog shampoo",
      "gentle fragrance dog shampoo",
      "muslin fragrance"
    ],
    related: ["calm-grooming-for-anxious-pets", "fig-and-neroli-scent-notes", "santal-a-primer"],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "the-complete-ritual-violet-leaf-muslin",
      "bath-ritual-trio"
    ]
  },
  {
    slug: "hinoki-and-bamboo-scent-notes",
    title: "Hinoki & Bamboo: The Scent of a Japanese Bathhouse.",
    seoTitle: "Hinoki & Bamboo: Dry Shampoo Scent Notes | Furrytail",
    description: "What hinoki cypress is, why Japanese bathhouses are built from it, what bamboo and white tea add, and why a woody scent suits a waterless dry shampoo.",
    excerpt: "Hinoki is the pale Japanese cypress that bathtubs and temples are built from. What it smells like, what bamboo and white tea add, and why we chose a clean, woody scent for a no-rinse dry foam shampoo.",
    ogDescription: "Hinoki cypress, fresh bamboo and white tea: the clean, woody scent behind our Dry Foam Shampoo.",
    category: "Fragrance",
    readTime: "5 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/hinoki-bamboo/main.webp",
      width: 1184,
      height: 864,
      alt: "A pale hinoki wood bath tub beside green bamboo stems and a folded towel in a calm, minimal bathroom"
    },
    keywords: [
      "hinoki scent",
      "hinoki oil",
      "what does hinoki smell like",
      "hinoki cypress",
      "bamboo fragrance",
      "dry shampoo for dogs",
      "waterless dog shampoo",
      "dry shampoo for cats"
    ],
    related: [
      "dry-bath-vs-wet-bath-for-dogs",
      "travelling-with-your-pet-waterless-essentials",
      "yuzu-and-white-musk-scent-notes"
    ],
    products: [
      "dry-foam-shampoo",
      "between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist",
      "no-rinse-duo-remedy-paw-cleaner-dry-foam-shampoo",
      "travel-kit-bundle"
    ]
  },
  {
    slug: "spearmint-and-sea-salt-scent-notes",
    title: "Spearmint & Sea Salt: Why Clean Paws Smell Cool.",
    seoTitle: "Spearmint & Sea Salt Paw Cleaner: Scent Notes | Furrytail",
    description: "Why spearmint, not peppermint, what sea salt and baking soda do in a paw cleaner, and how a cool, fresh scent keeps after-walk paw care pleasant.",
    excerpt: "Spearmint is the gentler cousin of peppermint. Why we chose it for the Paw Cleaner, what sea salt and baking soda do, and why a dog’s paws smell the way they do in the first place.",
    ogDescription: "Cool spearmint and sea salt: the fresh scent at the door after every walk.",
    category: "Fragrance",
    readTime: "5 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/spearmint-sea-salt/main.webp",
      width: 1184,
      height: 864,
      alt: "Fresh spearmint sprigs and coarse sea salt crystals in a small stone bowl on a pale counter"
    },
    keywords: [
      "spearmint and sea salt",
      "spearmint vs peppermint",
      "spearmint oil",
      "dog paw smell",
      "why do dog paws smell",
      "paw cleaner for dogs",
      "dog paw cleaner foam",
      "how to clean dog paws after walk"
    ],
    related: [
      "paw-cleaner-for-dogs-post-walk-paw-care",
      "why-is-my-dog-licking-its-paws",
      "vetiver-and-cypress-scent-notes"
    ],
    products: [
      "paw-cleaner",
      "after-walk-duo-paw-cleaner-refreshing-mist",
      "walk-ritual-kit",
      "out-back-duo"
    ]
  },
  {
    slug: "yuzu-and-white-musk-scent-notes",
    title: "Yuzu & White Musk: A Dog Perfume That Stays Light.",
    seoTitle: "Yuzu & White Musk Dog Perfume: Scent Notes | Furrytail",
    description: "What yuzu is, why ambrette seed is a plant musk, and how a light, water-based dog perfume spray lingers on the coat without overpowering your dog.",
    excerpt: "Yuzu is the Japanese citrus chefs and perfumers love. Ambrette is a seed that smells of musk. What each note is, how a light water-based mist carries them, and why a dog perfume should be gentle.",
    ogDescription: "Bright yuzu and warm ambrette seed musk: the light, lingering scent of Refreshing Mist.",
    category: "Fragrance",
    readTime: "5 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/yuzu-white-musk/main.webp",
      width: 1184,
      height: 864,
      alt: "Bright yellow yuzu fruits, one cut open, beside a small dish of ambrette seeds on a pale linen cloth"
    },
    keywords: [
      "yuzu and white musk",
      "what does yuzu smell like",
      "ambrette seed musk",
      "white musk fragrance",
      "dog perfume spray",
      "long lasting dog perfume",
      "dog coat spray",
      "dog perfume india"
    ],
    related: [
      "is-dog-perfume-safe",
      "hinoki-and-bamboo-scent-notes",
      "how-to-get-rid-of-dog-smell-in-house"
    ],
    products: [
      "refreshing-mist",
      "after-walk-duo-paw-cleaner-refreshing-mist",
      "fresh-walk-duo",
      "between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist"
    ]
  },
  {
    slug: "vetiver-and-cypress-scent-notes",
    title: "Vetiver & Cypress: Khus, Hinoki and the Walk Ahead.",
    seoTitle: "Vetiver (Khus) & Cypress Tick Spray: Scent Notes | Furrytail",
    description: "Vetiver is khus, the cooling root behind Indian summer curtains. What it smells like, what hinoki cypress, eucalyptus and neem add, and how Defense uses scent.",
    excerpt: "Vetiver is khus: the root woven into the cooling curtains of Indian summers. What it smells like, why it pairs with hinoki cypress, eucalyptus and neem, and how our Defense spray uses plant scent before every walk.",
    ogDescription: "Vetiver (khus), hinoki cypress, eucalyptus and neem: the earthy scent behind Defense.",
    category: "Fragrance",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/vetiver-cypress/main.webp",
      width: 1184,
      height: 864,
      alt: "Bundles of dried vetiver (khus) roots beside sprigs of cypress leaves and neem on a stone surface"
    },
    keywords: [
      "vetiver oil",
      "khus oil",
      "vetiver for dogs",
      "what does vetiver smell like",
      "khus fragrance",
      "natural tick spray for dogs",
      "tick spray with neem",
      "plant based tick repellent"
    ],
    related: [
      "ticks-fleas-and-the-indian-dog",
      "natural-tick-repellents-for-dogs",
      "spearmint-and-sea-salt-scent-notes"
    ],
    products: [
      "anti-tick-flea-spray",
      "out-back-duo",
      "fresh-walk-duo",
      "walk-ritual-kit"
    ]
  },
  {
    slug: "labrador-grooming-at-home",
    title: "Labrador Grooming at Home: Shedding, Bathing and Ears.",
    seoTitle: "Labrador Grooming at Home: Shedding & Bath | Furrytail",
    description: "How to groom a Labrador at home in India: brushing a shedding double coat, how often to bathe, drying after swims, ear care and the best kind of shampoo.",
    excerpt: "Labradors look low-maintenance until you see the hair on your sofa. How to brush a shedding double coat, how often to bathe, why drying matters after every swim, and a simple weekly routine.",
    ogDescription: "Short coat, serious shedding. A practical home grooming routine for your Labrador.",
    category: "Breeds",
    readTime: "7 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/labrador/main.webp",
      width: 1184,
      height: 864,
      alt: "A happy yellow Labrador sitting on a light wooden floor in a bright Indian living room, being brushed"
    },
    keywords: [
      "labrador grooming",
      "labrador grooming at home",
      "labrador hair fall",
      "labrador shedding",
      "best shampoo for labrador",
      "how often to bathe a labrador",
      "labrador ear cleaning"
    ],
    related: [
      "best-shampoo-for-labrador-in-india",
      "golden-retriever-grooming-at-home",
      "dog-hair-fall-vs-shedding"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "paw-cleaner",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: "german-shepherd-grooming-at-home",
    title: "German Shepherd Grooming at Home: Taming the Undercoat.",
    seoTitle: "German Shepherd Grooming at Home: Coat & Bath | Furrytail",
    description: "How to groom a German Shepherd at home: brushing a heavy double coat, coat blowing season, how often to bathe, drying properly and ear and paw care in India.",
    excerpt: "German Shepherds shed so much they have a nickname: the German Shedder. How to brush a heavy double coat, what coat blowing season means, how often to bathe, and how to dry that thick undercoat properly.",
    ogDescription: "A heavy double coat, a steady shed and a working dog’s skin. Grooming a German Shepherd at home.",
    category: "Breeds",
    readTime: "7 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/german-shepherd/main.webp",
      width: 1184,
      height: 864,
      alt: "A German Shepherd lying calmly on a terrace while being brushed with an undercoat rake, tufts of fur beside it"
    },
    keywords: [
      "german shepherd grooming",
      "german shepherd grooming at home",
      "german shepherd shedding",
      "german shepherd hair fall",
      "best shampoo for german shepherd",
      "how often to bathe a german shepherd",
      "gsd grooming"
    ],
    related: [
      "best-shampoo-for-german-shepherd-in-india",
      "labrador-grooming-at-home",
      "dog-hair-fall-vs-shedding"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo",
      "paw-cleaner",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: "pomeranian-grooming-at-home",
    title: "Pomeranian Grooming at Home: Brushing, Bathing and Drying a Puffball.",
    seoTitle: "Pomeranian Grooming at Home: Brush, Bath & Dry | Furrytail",
    description: "How to groom a Pomeranian at home: line brushing a double coat, preventing mats, how often to bathe, drying properly, and why you should never shave a Pom.",
    excerpt: "All that fluff is a double coat that mats from the inside out. How to line-brush a Pomeranian, how often to bathe, how to dry that dense undercoat, and why shaving a Pom is a mistake.",
    ogDescription: "Small dog, big coat. A home grooming routine for your Pomeranian.",
    category: "Breeds",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/pomeranian/main.webp",
      width: 1184,
      height: 864,
      alt: "A fluffy orange Pomeranian sitting on a woman’s lap on a cream sofa while she gently brushes its coat"
    },
    keywords: [
      "pomeranian grooming",
      "pomeranian grooming at home",
      "best shampoo for pomeranian",
      "how often to bathe a pomeranian",
      "pomeranian hair fall",
      "pomeranian shedding",
      "pomeranian coat care"
    ],
    related: [
      "shih-tzu-grooming-at-home",
      "puppy-first-bath-and-grooming-basics",
      "how-to-dry-a-dog-after-a-bath"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo",
      "paw-cleaner"
    ]
  },
  {
    slug: "persian-cat-grooming-at-home",
    title: "Persian Cat Grooming at Home: Daily Combing, Bathing and Eyes.",
    seoTitle: "Persian Cat Grooming at Home: Coat, Bath & Eyes | Furrytail",
    description: "How to groom a Persian cat at home: daily combing to prevent mats, how often to bathe a Persian, choosing a cat shampoo, drying, tear stains and hairballs.",
    excerpt: "A Persian cannot keep that coat in order alone. How to comb daily without a fight, when a Persian needs a bath, which cat shampoo to use, and how to care for the eyes and face.",
    ogDescription: "The most beautiful coat in the cat world needs a little help every day.",
    category: "Cats",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/persian-cat/main.webp",
      width: 1184,
      height: 864,
      alt: "A white Persian cat lying calmly on a soft blanket while a woman combs its long coat with a metal comb"
    },
    keywords: [
      "persian cat grooming",
      "persian cat grooming at home",
      "shampoo for persian cat",
      "how often to bathe a persian cat",
      "persian cat matted hair",
      "persian cat tear stains",
      "cat dry shampoo"
    ],
    related: [
      "best-cat-shampoo-in-india",
      "cat-hair-fall-vs-shedding",
      "cat-dandruff-and-greasy-fur"
    ],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "puppy-first-bath-and-grooming-basics",
    title: "Your Puppy’s First Bath (and Everything Before It).",
    seoTitle: "Puppy's First Bath: When & How to Bathe a Puppy | Furrytail",
    description: "When can puppies take a bath, how to bathe a puppy for the first time, how often to bathe a puppy and the grooming habits to start at home in the first weeks.",
    excerpt: "When a puppy is ready for a first bath, how to make it calm instead of scary, how to keep a puppy clean before then, and the small grooming habits worth starting in the first weeks home.",
    ogDescription: "The first bath sets the tone for every bath after it. Here is how to make it a good one.",
    category: "Care",
    readTime: "7 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/puppy-first-bath/main.webp",
      width: 1184,
      height: 864,
      alt: "A tiny golden puppy wrapped in a soft cream towel on a woman’s lap after its first bath"
    },
    keywords: [
      "when can puppies take a bath",
      "how to bathe a puppy first time",
      "puppy first bath",
      "how often to bathe a puppy",
      "puppy grooming at home",
      "can i bathe my puppy",
      "puppy shampoo",
      "how to clean a puppy without a bath"
    ],
    related: ["best-puppy-shampoo-in-india", "calm-grooming-for-anxious-pets", "how-to-bathe-a-dog-at-home"],
    products: [
      "gentle-daily-shampoo-violet-leaf-muslin",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "dog-dandruff-and-dry-skin",
    title: "Dog Dandruff and Dry Skin: What Grooming Can Fix, and What It Can’t.",
    seoTitle: "Dog Dandruff & Dry Skin: Causes & What Helps | Furrytail",
    description: "Why dogs get dandruff and dry, flaky skin, what grooming habits help (brushing, gentler baths, rinsing well), and the signs that mean it is time to see a vet.",
    excerpt: "White flakes in the coat are common, and often the result of how a dog is washed. The usual causes, the grooming habits that help, and the signs that mean flakes are a job for your vet.",
    ogDescription: "White flakes in the coat are common. Sometimes the fix is in the bath; sometimes it is at the vet.",
    category: "Care",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/dandruff/main.webp",
      width: 1184,
      height: 864,
      alt: "A black dog lying on a rug while its owner brushes its glossy coat in soft winter light"
    },
    keywords: [
      "dog dandruff",
      "dog dry skin",
      "dog dandruff causes",
      "white flakes on dog",
      "dog flaky skin",
      "dog dry skin in winter",
      "best shampoo for dog dry skin",
      "walking dandruff"
    ],
    related: [
      "how-often-should-you-bathe-your-dog",
      "winter-dog-care-india",
      "can-i-use-human-shampoo-on-my-dog"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "how-to-clean-dog-ears-at-home",
    title: "How to Clean Your Dog’s Ears at Home (Safely).",
    seoTitle: "How to Clean Dog Ears at Home, Safely | Furrytail",
    description: "How to check and clean your dog’s ears at home, how often to do it, why cotton buds are a bad idea, and the signs of an ear problem that needs your vet.",
    excerpt: "A weekly look, a gentle wipe and dry ears after every bath prevent most problems. How to check and clean your dog’s ears at home, which breeds need more care, and when to leave it to the vet.",
    ogDescription: "Look weekly, wipe gently, keep them dry. Ear care for dogs at home.",
    category: "Care",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/ear-cleaning/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman gently lifting the floppy ear of a calm spaniel to look inside, in a bright living room"
    },
    keywords: [
      "how to clean dog ears",
      "how to clean dog ears at home",
      "dog ear cleaning",
      "how often to clean dog ears",
      "dog ear smell",
      "dog shaking head",
      "dog ear wax",
      "cleaning dog ears after bath"
    ],
    related: [
      "labrador-grooming-at-home",
      "how-to-bathe-a-dog-at-home",
      "why-your-dog-still-smells-after-a-bath"
    ],
    products: [
      "gentle-daily-shampoo-fig-neroli"
    ]
  },
  {
    slug: "is-dog-perfume-safe",
    title: "Is Dog Perfume Safe? How to Choose and Use One.",
    seoTitle: "Is Dog Perfume Safe? How to Choose & Use One | Furrytail",
    description: "Is perfume safe for dogs? Why human perfume is a bad idea, what to look for in a dog perfume spray, how to use it, and why a fragrance won’t fix a smelly dog.",
    excerpt: "Dog perfume can be a pleasant finishing touch – if it is made for dogs, used lightly and never used to cover up a problem. Why human perfume is a bad idea, what to check on the label and how to apply it.",
    ogDescription: "A good dog perfume is light, made for dogs and never a cover-up. Here is how to choose one.",
    category: "Care",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/dog-perfume/main.webp",
      width: 1184,
      height: 864,
      alt: "A woman lightly misting the back of a fluffy white dog from a distance in a bright living room"
    },
    keywords: [
      "is dog perfume safe",
      "dog perfume",
      "dog perfume spray",
      "can i put perfume on my dog",
      "long lasting dog perfume",
      "dog cologne"
    ],
    related: [
      "best-dog-deodorant-spray-in-india",
      "yuzu-and-white-musk-scent-notes",
      "why-your-dog-still-smells-after-a-bath"
    ],
    products: [
      "refreshing-mist",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "natural-tick-repellents-for-dogs",
    title: "Natural Tick Repellents for Dogs: What Helps, What Doesn’t.",
    seoTitle: "Natural Tick Repellents for Dogs: What Helps | Furrytail",
    description: "Neem, vetiver, lemon, vinegar: which natural tick repellents for dogs make sense, which home remedies to skip, and how repellents fit with vet tick prevention.",
    excerpt: "Lemon water, vinegar, neem, coconut oil: the internet is full of tick remedies. What a natural repellent can and can’t do, which DIY ideas to skip, and how to build a tick routine with your vet.",
    ogDescription: "A natural repellent is one part of a tick routine. Here is how the parts fit together.",
    category: "Care",
    readTime: "7 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/natural-tick-repellents/main.webp",
      width: 1184,
      height: 864,
      alt: "An Indian dog walking through a sunny park path with its owner, long grass on either side"
    },
    keywords: [
      "natural tick repellent for dogs",
      "home remedies for ticks on dogs",
      "does neem repel ticks",
      "lemon spray for dog ticks",
      "vinegar for dog ticks",
      "how to prevent ticks on dogs naturally",
      "tick prevention for dogs india"
    ],
    related: [
      "best-anti-tick-spray-for-dogs-in-india",
      "ticks-fleas-and-the-indian-dog",
      "vetiver-and-cypress-scent-notes"
    ],
    products: [
      "anti-tick-flea-spray",
      "out-back-duo",
      "walk-ritual-kit"
    ]
  },
  {
    slug: "how-to-dry-a-dog-after-a-bath",
    title: "How to Dry a Dog After a Bath (the Step Everyone Rushes).",
    seoTitle: "How to Dry a Dog After a Bath: Towel & Dryer | Furrytail",
    description: "How to dry a dog after a bath, fast and properly: towel technique, using a hair dryer safely, drying without a dryer, ears and paws, and why drying matters.",
    excerpt: "A damp undercoat is where most after-bath smell and skin trouble start. How to towel-dry properly, how to use a dryer safely, how to dry a dog without one, and why “dry” means dry to the skin.",
    ogDescription: "Bath day isn’t over until the coat is dry to the skin. Here is how.",
    category: "Care",
    readTime: "6 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/how-to-dry-a-dog/main.webp",
      width: 1184,
      height: 864,
      alt: "A happy golden dog wrapped in a large towel being rubbed dry by its owner on a bathroom floor"
    },
    keywords: [
      "how to dry a dog after a bath",
      "how to dry a dog fast",
      "how to dry a dog without a hair dryer",
      "can i use a hair dryer on my dog",
      "dog smells after drying",
      "how to dry dog ears",
      "drying a double coated dog"
    ],
    related: [
      "how-to-bathe-a-dog-at-home",
      "why-your-dog-still-smells-after-a-bath",
      "the-monsoon-ritual"
    ],
    products: [
      "gentle-daily-shampoo-fig-neroli",
      "dry-foam-shampoo"
    ]
  },
  {
    slug: "neem-and-coconut-oil-for-dogs",
    title: "Neem, Coconut Oil and Homemade Dog Shampoo: What the Evidence Says.",
    seoTitle: "Neem & Coconut Oil for Dogs: Home Remedies | Furrytail",
    description: "Is neem good for dogs’ skin? Can you put coconut oil on a dog? Is homemade dog shampoo a good idea? What the evidence says about popular Indian home remedies.",
    excerpt: "Neem leaves, coconut oil, besan and curd: Indian homes have a remedy for everything. What the evidence says about the popular ones, which to use carefully, which to skip, and why “natural” still needs formulating.",
    ogDescription: "Indian homes have a remedy for everything. Here is which ones are worth using on your dog.",
    category: "Ingredients",
    readTime: "7 min read",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    image: {
      src: "/images/journal/neem-coconut-oil/main.webp",
      width: 1184,
      height: 864,
      alt: "Fresh neem leaves, half a coconut and a small bowl of coconut oil on a rustic stone counter"
    },
    keywords: [
      "neem for dogs",
      "neem for dogs skin",
      "coconut oil for dogs skin",
      "coconut oil for dog paws",
      "homemade dog shampoo",
      "neem oil for dogs",
      "besan bath for dogs",
      "home remedies for dog skin"
    ],
    related: [
      "what-does-natural-mean-in-pet-care",
      "natural-tick-repellents-for-dogs",
      "dog-dandruff-and-dry-skin"
    ],
    products: [
      "gentle-daily-shampoo-santal-white-tea",
      "paw-cleaner",
      "anti-tick-flea-spray"
    ]
  },
  {
    slug: 'travelling-with-your-pet-waterless-essentials',
    title: 'Travelling With Your Pet? Pack These Waterless Essentials.',
    seoTitle: "Travelling With Your Dog: Waterless Essentials | Furrytail",
    description:
      "What to pack when travelling with your dog or cat: four waterless essentials that keep your pet clean, fresh and protected on any trip - no tub, no rinse.",
    excerpt:
      'Four waterless essentials keep your pet clean, fresh and protected on any trip, with no tub, no hose and no rinse. What to pack, when to use each one, and a simple travel-day routine.',
    ogDescription: 'Four waterless essentials keep your pet clean, fresh and protected on any trip - no tub, no hose, no rinse.',
    category: 'Travel',
    readTime: '5 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/travel/main.webp',
      width: 1184,
      height: 864,
      alt: 'A golden retriever on the back seat of a car on a hill road trip, with a travel bag and towel beside it',
    },
    keywords: ['travelling with dog', 'dog travel essentials', 'travelling with pets in india', 'road trip with dog', 'how to keep dog clean while travelling', 'waterless dog shampoo', 'dog travel kit'],
    related: ['dry-bath-vs-wet-bath-for-dogs', 'best-dry-shampoo-for-dogs-in-india', 'diwali-pet-safety-tips'],
    products: ['dry-foam-shampoo', 'paw-cleaner', 'anti-tick-flea-spray', 'refreshing-mist'],
  },
  {
    slug: "winter-dog-care-india",
    title: "Winter Dog Care in India: Cold, Smog and Dry Skin.",
    seoTitle: "Winter Dog Care in India: Cold, Smog & Dry Skin | Furrytail",
    description:
      "Winter care for dogs in Delhi NCR and North India: keeping warm, walking in smog and fog, bathing in the cold, dry skin and paws, and heater safety.",
    excerpt:
      "North Indian winters bring cold mornings, thick smog and dry air. Who feels the cold most, keeping warm safely, walking in smog and fog, bathing in winter, dry skin and paws, and heater safety.",
    ogDescription: "North Indian winters bring cold mornings, thick smog and dry air. Your dog’s routine should change with them.",
    category: "Seasonal",
    readTime: "7 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/winter/main.webp',
      width: 1184,
      height: 864,
      alt: "An indie dog in a knitted sweater on a misty winter morning walk in a Delhi park",
    },
    keywords: ["winter dog care tips","how to take care of dog in winter","dog care in winter india","dog bath in winter","dog dry skin in winter","do dogs need sweaters","air pollution and dogs"],
    related: ["dog-dandruff-and-dry-skin", "how-to-dry-a-dog-after-a-bath", "diwali-pet-safety-tips"],
    products: ["gentle-daily-shampoo-santal-white-tea","dry-foam-shampoo","paw-cleaner"],
  },
  {
    slug: "diwali-pet-safety-tips",
    title: "Diwali and Your Pet: Firecrackers, Smoke and a Calmer Festival.",
    seoTitle: "Diwali Pet Safety: Calm a Dog During Crackers | Furrytail",
    description:
      "How to keep your dog or cat calm and safe this Diwali: firecracker anxiety, a safe den, smoke and air quality, diyas, sweets, and keeping pets from bolting.",
    excerpt:
      "The festival of lights is also, for a dog, the loudest week of the year. Signs of fear, building a safe den, what to do during the crackers, smoke and air quality, diyas, sweets, and keeping pets from getting lost.",
    ogDescription: "The festival of lights is also, for a dog, the loudest week of the year. A little planning makes it gentler.",
    category: "Seasonal",
    readTime: "7 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/diwali/main.webp',
      width: 1184,
      height: 864,
      alt: "A golden retriever asleep on its bed in a living room decorated for Diwali, with lit diyas on a high shelf out of reach",
    },
    keywords: ["diwali pet safety tips","how to calm dog during diwali","dog scared of crackers","diwali dog anxiety","firecrackers and pets","diwali tips for pet parents","cats and diwali"],
    related: ["calm-grooming-for-anxious-pets", "travelling-with-your-pet-waterless-essentials", "winter-dog-care-india"],
    products: ["paw-cleaner","dry-foam-shampoo"],
  },
  {
    slug: 'how-to-choose-a-dog-shampoo',
    title: 'How to Choose a Dog Shampoo: A Checklist for Indian Pet Parents.',
    seoTitle: "How to Choose a Dog Shampoo: Buyer's Checklist | Furrytail",
    description:
      "How to choose the best dog shampoo in India: what to look for on the label, and how to match it to coat, sensitive skin, puppies, cats and climate.",
    excerpt:
      'There is no single best dog shampoo - there is the right one for your dog. Read the formula, not the front label, then match it to coat, skin, age, cats at home and the Indian climate. A practical eight-point checklist.',
    ogDescription: 'Read the formula, not the front label - then match it to the dog in front of you.',
    category: 'Ingredients',
    readTime: '6 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-23',
    image: {
      src: '/images/journal/choose-shampoo/main.webp',
      width: 1184,
      height: 864,
      alt: 'A woman reading the back label of a pet shampoo bottle while her golden retriever rests its head on her knee',
    },
    keywords: ['best dog shampoo in india', 'how to choose dog shampoo', 'best dog shampoo ingredients', 'dog shampoo for sensitive skin', 'dog shampoo for puppies', 'best shampoo for dogs', 'dog shampoo and conditioner'],
    related: ['best-dog-shampoo-in-india', 'what-we-found-in-most-pet-shampoos', 'sulphate-free-dog-shampoo'],
    products: ['gentle-daily-shampoo-santal-white-tea', 'gentle-daily-shampoo-fig-neroli', 'gentle-daily-shampoo-violet-leaf-muslin', 'dry-foam-shampoo'],
  },
  {
    slug: "can-you-bathe-a-cat",
    title: "Can You Bathe a Cat? Cat Grooming at Home.",
    seoTitle: "Can You Bathe a Cat? Cat Grooming at Home | Furrytail",
    description:
      "Do cats need baths? When to bathe a cat, how to do it calmly, waterless options for cats who hate water, and grooming long-haired and Persian cats.",
    excerpt:
      "Most cats keep themselves beautifully clean; some need a little help. When a cat actually needs a bath, how to do it calmly, waterless options for cats who hate water, and caring for Persian and long-haired coats.",
    ogDescription: "Most cats keep themselves beautifully clean. Some need a little help.",
    category: "Cats",
    readTime: "6 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/cat-grooming/main.webp',
      width: 1184,
      height: 864,
      alt: "A fluffy Persian cat being gently groomed on a woman’s lap in a bright living room",
    },
    keywords: ["can you bathe a cat","how to bathe a cat","cat grooming at home","cat shampoo","cat dry shampoo","persian cat grooming","can you bathe a cat with dog shampoo"],
    related: ["best-cat-shampoo-in-india", "best-dry-shampoo-for-cats-in-india", "why-does-my-cat-smell-bad"],
    products: ["gentle-daily-shampoo-violet-leaf-muslin","gentle-daily-shampoo-fig-neroli","gentle-daily-shampoo-santal-white-tea","dry-foam-shampoo"],
  },
  {
    slug: "summer-dog-care-india",
    title: "Summer Dog Care in India: Grooming Through the Heat.",
    seoTitle: "Summer Dog Care in India: Heat, Grooming & Paws | Furrytail",
    description:
      "How to care for your dog in Indian summer: safe walk times, hot pavements and paws, grooming a double coat in the heat, bathing, ticks and heatstroke signs.",
    excerpt:
      "Indian summers ask a lot of a dog in a fur coat. Safe walk times, the seven-second pavement test, brushing (not shaving) a double coat, bathing in the heat, ticks, and the signs of heatstroke.",
    ogDescription: "Indian summers ask a lot of a dog in a fur coat. A few habits make it easier.",
    category: "Seasonal",
    readTime: "7 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/summer-care/main.webp',
      width: 1184,
      height: 864,
      alt: "A dog drinking from a ceramic water bowl in the shade on a sunlit Indian apartment balcony",
    },
    keywords: ["summer dog care tips","how to take care of dogs in summer","dog care in summer india","dog grooming in summer","hot pavement dog paws","heatstroke in dogs","should i shave my dog in summer"],
    related: ["winter-dog-care-india","the-monsoon-ritual","ticks-fleas-and-the-indian-dog"],
    products: ["anti-tick-flea-spray","paw-cleaner","gentle-daily-shampoo-santal-white-tea","dry-foam-shampoo"],
  },
  {
    slug: "how-to-get-rid-of-dog-smell-in-house",
    title: "How to Get Rid of Dog Smell in the House.",
    seoTitle: "How to Get Rid of Dog Smell in the House | Furrytail",
    description:
      "Why your home smells of dog and how to fix it at the source: bedding, sofas, rugs, damp, the dog itself - plus a weekly routine for a fresh home.",
    excerpt:
      "A home that smells of dog isn’t a dirty home - it’s a home with a source you haven’t found yet. Bedding, sofas, rugs, damp, accidents and the dog itself, plus a weekly fresh-home routine.",
    ogDescription: "A home that smells of dog isn’t a dirty home. It’s a home with a source you haven’t found yet.",
    category: "Home",
    readTime: "6 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/house-smell/main.webp',
      width: 1184,
      height: 864,
      alt: "A bright, airy living room with open windows and a clean dog resting on a freshly made dog bed",
    },
    keywords: ["how to get rid of dog smell in house","dog smell in house","how to get rid of dog smell on couch","dog smell in room","dog smell on blankets","dog smell remover"],
    related: ["is-dog-perfume-safe", "yuzu-and-white-musk-scent-notes", "why-your-dog-still-smells-after-a-bath"],
    products: ["refreshing-mist","dry-foam-shampoo","paw-cleaner"],
  },
  {
    slug: "why-is-my-dog-licking-its-paws",
    title: "Why Is My Dog Licking Its Paws?",
    seoTitle: "Why Is My Dog Licking Its Paws? Causes & Help | Furrytail",
    description:
      "Normal grooming or a sign of something more? Why dogs lick their paws, what to check at home, how to keep paws clean and dry, and when to see your vet.",
    excerpt:
      "A little licking is grooming; a lot of licking is a message. The common reasons dogs lick their paws, what to check at home, how to keep paws clean and dry, and when it’s time for the vet.",
    ogDescription: "A little licking is grooming. A lot of licking is a message.",
    category: "Care",
    readTime: "6 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/paw-licking/main.webp',
      width: 1184,
      height: 864,
      alt: "A beagle lying on a rug licking its front paw in soft afternoon light",
    },
    keywords: ["dog licking paws","why is my dog licking its paws","dog licking paws too much","dog licking paws meaning","dog paws red and itchy","dog chewing paws"],
    related: ["paw-cleaner-for-dogs-post-walk-paw-care","the-monsoon-ritual","ticks-fleas-and-the-indian-dog"],
    products: ["paw-cleaner"],
  },
  {
    slug: "dog-hair-fall-vs-shedding",
    title: "Dog Hair Fall vs Normal Shedding: When to Worry.",
    seoTitle: "Dog Hair Fall vs Normal Shedding: When to Worry | Furrytail",
    description:
      "Is your dog’s hair fall normal shedding or a problem? How to tell the difference, how to manage shedding at home, and the signs that need a vet.",
    excerpt:
      "Hair on the sofa is normal; hair missing from the dog isn’t. How to tell normal shedding from a skin problem, the right brush for each coat, bathing for shedding, and when to see a vet.",
    ogDescription: "Hair on the sofa is normal. Hair missing from the dog isn’t.",
    category: "Care",
    readTime: "6 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/hair-fall/main.webp',
      width: 1184,
      height: 864,
      alt: "A black labrador lying on a rug beside a deshedding brush and a small pile of shed hair",
    },
    keywords: ["dog hair fall","dog hair fall reason","dog shedding","labrador hair fall","dog shedding season","dog losing hair in patches","deshedding brush"],
    related: ["golden-retriever-grooming-at-home","how-to-bathe-a-dog-at-home","how-often-should-you-bathe-your-dog"],
    products: ["gentle-daily-shampoo-santal-white-tea","gentle-daily-shampoo-fig-neroli","gentle-daily-shampoo-violet-leaf-muslin"],
  },
  {
    slug: "golden-retriever-grooming-at-home",
    title: "Golden Retriever Grooming at Home: Coat, Ears and Bath.",
    seoTitle: "Golden Retriever Grooming at Home: Coat & Bath | Furrytail",
    description:
      "How to groom a Golden Retriever at home: brushing a double coat, shedding season, ears, bathing and drying - and why you shouldn’t shave a Golden in summer.",
    excerpt:
      "That golden coat is built for weather; your job is to keep it working. Brushing a double coat, shedding season, why not to shave, ears, paws, bathing and drying, and the best shampoo for a Golden.",
    ogDescription: "That golden coat is built for weather. Your job is to keep it working.",
    category: "Breeds",
    readTime: "7 min read",
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/golden-retriever/main.webp',
      width: 1184,
      height: 864,
      alt: "A happy golden retriever with a glossy, brushed feathered coat sitting in a sunlit living room",
    },
    keywords: ["golden retriever grooming","golden retriever grooming at home","golden retriever shedding","how to bathe a golden retriever","should i shave my golden retriever"],
    related: ["best-shampoo-for-golden-retriever-in-india", "labrador-grooming-at-home", "how-to-dry-a-dog-after-a-bath"],
    products: ["gentle-daily-shampoo-santal-white-tea","dry-foam-shampoo","paw-cleaner","anti-tick-flea-spray"],
  },
  {
    slug: 'shih-tzu-grooming-at-home',
    title: 'Shih Tzu Grooming at Home: Coat, Face, Paws and Bath.',
    seoTitle: 'Shih Tzu Grooming at Home: A Complete Guide | Furrytail',
    description:
      'How to groom a Shih Tzu at home: daily brushing, keeping the face and eyes clean, paws, bathing and drying a long double coat, and the best shampoo to use.',
    excerpt:
      'That flowing coat is beautiful, and it asks for a little care every day. Daily brushing, the face and eyes, ears, paws, and how to bathe and dry a long double coat without mats.',
    ogDescription: 'That flowing coat is beautiful - and it asks for a little care every single day.',
    category: 'Breeds',
    readTime: '7 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/shih-tzu/main.webp',
      width: 1184,
      height: 864,
      alt: 'A groomed white and gold Shih Tzu with a top-knot sitting on a cream sofa in a bright apartment',
    },
    keywords: [
      'shih tzu grooming at home',
      'shih tzu grooming',
      'how to bathe a shih tzu',
      'shih tzu coat care',
    ],
    related: ["best-shampoo-for-shih-tzu-in-india", "pomeranian-grooming-at-home", "how-to-clean-dog-ears-at-home"],
    products: ['gentle-daily-shampoo-violet-leaf-muslin', 'dry-foam-shampoo', 'paw-cleaner', 'refreshing-mist'],
  },
  {
    slug: 'how-to-bathe-a-dog-at-home',
    title: 'How to Bathe a Dog at Home: The Ritual, Step by Step.',
    seoTitle: 'How to Bathe a Dog at Home, Step by Step | Furrytail',
    description:
      'A calm, step-by-step guide to bathing your dog at home: brushing, wetting to the skin, lathering, rinsing and drying - plus puppies and dogs who hate water.',
    excerpt:
      'A good bath isn’t fast or foamy. It’s slow, thorough and finished properly: brush first, wet to the skin, lather less than you expect, rinse longer than you think, and dry right down to the skin.',
    ogDescription: 'A good bath isn’t fast or foamy. It’s slow, thorough, and finished properly.',
    category: 'Ritual',
    readTime: '7 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/bathe-at-home/main.webp',
      width: 1184,
      height: 864,
      alt: 'A calm golden retriever in a home bathtub while its owner works a gentle lather into the coat',
    },
    keywords: [
      'how to bathe a dog at home',
      'how to bathe a dog',
      'how to bathe a dog that hates water',
      'how to bathe a puppy for the first time',
      'when can puppies take a bath',
      'how to dry a dog after a bath',
      'dog bathing tips',
    ],
    related: ["how-to-dry-a-dog-after-a-bath", "puppy-first-bath-and-grooming-basics", "how-often-should-you-bathe-your-dog"],
    products: ['gentle-daily-shampoo-santal-white-tea', 'gentle-daily-shampoo-fig-neroli', 'gentle-daily-shampoo-violet-leaf-muslin'],
  },
  {
    slug: 'dry-bath-vs-wet-bath-for-dogs',
    title: 'Dry Bath vs. Wet Bath: When Does Your Dog Actually Need Either?',
    seoTitle: 'Dry Bath vs Wet Bath for Dogs: Which & When | Furrytail',
    description:
      'Dry shampoo or a full bath? When a waterless dry bath is enough, when your dog needs water, and how to keep your dog clean between baths.',
    excerpt:
      'A waterless bath isn’t a shortcut - it’s a different tool for a different problem. When a wet bath is the right call, when a dry bath is enough, what a dry bath can’t do, and how to keep your dog clean between baths.',
    ogDescription: 'A waterless bath isn’t a shortcut. It’s a different tool for a different problem.',
    category: 'Care',
    readTime: '6 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/dry-vs-wet/main.webp',
      width: 1184,
      height: 864,
      alt: 'A woman massaging a light foam into a relaxed beagle’s dry coat on a mat in a living room',
    },
    keywords: [
      'dry bath for dogs',
      'dry shampoo for dogs',
      'waterless dog shampoo',
      'no rinse dog shampoo',
      'how to clean a dog without bathing',
      'how to keep dog clean between baths',
      'dry shampoo for cats',
    ],
    related: ["best-dry-shampoo-for-dogs-in-india", "hinoki-and-bamboo-scent-notes", "travelling-with-your-pet-waterless-essentials"],
    products: ['dry-foam-shampoo', 'paw-cleaner', 'refreshing-mist'],
  },
  {
    slug: 'can-i-use-human-shampoo-on-my-dog',
    title: 'Why Human Shampoo Doesn’t Belong in Your Dog’s Bath.',
    seoTitle: 'Can I Use Human Shampoo on My Dog? | Furrytail',
    description:
      'Can you use human shampoo on a dog or cat? Why skin pH, cleansers and fragrance differ - and what to use instead, from puppies to everyday baths.',
    excerpt:
      'It’s the bottle that’s already in the bathroom. Why dog skin isn’t human skin, what about baby shampoo, cats and puppies, what to do if you’ve already used it, and what to look for in a dog shampoo instead.',
    ogDescription: 'It’s the bottle that’s already in the bathroom. That doesn’t make it the right one.',
    category: 'Care',
    readTime: '6 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/human-shampoo/main.webp',
      width: 1184,
      height: 864,
      alt: 'A golden retriever sitting in a bright bathroom beside a shelf of human shampoo bottles',
    },
    keywords: [
      'can i use human shampoo on my dog',
      'human shampoo on dogs',
      'can i use human shampoo on my cat',
      'can i use human shampoo on my puppy',
      'dog shampoo ph vs human',
      'baby shampoo for dogs',
      'dog shampoo',
    ],
    related: ['how-to-bathe-a-dog-at-home', 'best-dog-shampoo-in-india', 'reading-the-inci-list'],
    products: ['gentle-daily-shampoo-santal-white-tea', 'gentle-daily-shampoo-fig-neroli', 'gentle-daily-shampoo-violet-leaf-muslin'],
  },
  {
    slug: 'why-your-dog-still-smells-after-a-bath',
    title: 'Why Your Dog Still Smells After a Bath.',
    seoTitle: 'Why Your Dog Still Smells After a Bath | Furrytail Journal',
    description:
      'Why does your dog still smell after a bath? Learn how drying, shampoo residue, bedding, ears and skin may contribute—and when to call the vet.',
    excerpt:
      'The bath is over, but a musty smell never quite left. Before reaching for the shampoo again: how drying, rinsing, bedding, collars, ears and skin can each play a part, and where everyday freshness ends and veterinary care begins.',
    ogDescription:
      'Your dog has had a bath, but the smell is still there. Before reaching for the shampoo again, learn what the coat, ears, skin and everyday surroundings may be telling you.',
    category: 'Care',
    readTime: '6 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/dog-smells-after-bath/main.webp',
      width: 1432,
      height: 955,
      alt: 'A wet golden retriever being towel-dried in a bright bathroom after a bath',
    },
    keywords: [
      'dog smells after bath',
      'dog still smells after bathing',
      'wet dog smell after bath',
      'dog smells musty after bath',
      'how to dry a dog properly after a bath',
      'dog ear smell after bath',
      'why does my dog’s skin smell',
      'how often should you bathe a dog',
      'clean dog bedding and collars',
    ],
    related: ['how-to-dry-a-dog-after-a-bath', 'is-dog-perfume-safe', 'best-dog-deodorant-spray-in-india'],
    products: ['refreshing-mist', 'gentle-daily-shampoo-santal-white-tea'],
  },
  {
    slug: 'what-does-natural-mean-in-pet-care',
    title: 'What Does “Natural” Actually Mean in Pet Care?',
    seoTitle: 'What Does Natural Mean in Pet Care? | Furrytail',
    description:
      'Is natural dog shampoo always safer? Understand ingredient origin, ISO 16128-2, formulation quality and what to look for on a pet-care label.',
    excerpt:
      'The word natural sounds reassuring. But an ingredient’s origin cannot tell you everything about its safety, concentration or purpose. A practical guide to reading pet-care claims with more clarity – and less marketing noise.',
    ogTitle: 'Natural Doesn’t Automatically Mean Better',
    ogDescription:
      'The word natural tells you something about an ingredient’s origin. It does not, by itself, tell you whether a product is safe, effective or right for your pet.',
    category: 'Ingredients',
    readTime: '7 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-23',
    image: {
      src: '/images/journal/what-natural-means/main.webp',
      width: 1432,
      height: 955,
      alt: 'Botanical ingredients – green tea leaves, white blossoms, sea salt, mint, wood and a glass flask of oil – on a sunlit stone surface',
    },
    keywords: [
      'natural dog shampoo',
      'natural pet care products',
      'natural vs synthetic ingredients',
      'naturally derived ingredients for dogs',
      'natural origin index',
      'ISO 16128-2',
      'dog shampoo ingredients',
      'is natural dog shampoo safer',
      'are synthetic ingredients bad for dogs',
      'how to read dog shampoo labels',
    ],
    related: ["neem-and-coconut-oil-for-dogs", "reading-the-inci-list", "natural-origin-index-explained"],
    products: ['gentle-daily-shampoo-santal-white-tea'],
  },
  {
    slug: 'paw-cleaner-for-dogs-post-walk-paw-care',
    title: 'The Paw Problem: What Happens Between Walks.',
    seoTitle: 'Paw Cleaner for Dogs: The Post-Walk Paw Routine | Furrytail',
    description:
      'How to clean dog paws after walks without overdoing it. A practical guide to paw hygiene, drying, monsoon care and when paws need a vet.',
    excerpt:
      'A walk doesn’t really end at the front door. The paws are where the outside world meets the home, and good paw care is about knowing when to clean, when simply to inspect, and when to pay closer attention.',
    ogDescription:
      'The walk ends at the door. The paws don’t. A proportionate, post-walk approach to dog paw care.',
    category: 'Care',
    readTime: '6 min read',
    datePublished: '2026-10-12',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/paw-problem/main.webp',
      width: 1432,
      height: 955,
      alt: 'A happy dog with muddy legs standing at an apartment front door after a walk, on a woven doormat',
    },
    keywords: [
      'paw cleaner for dogs',
      'dog paw cleaning',
      'how to clean dog paws after a walk',
      'clean dog paws after walk',
      'muddy dog paws',
      'paw hygiene for dogs',
      'dog paw care',
      'dog paw cleaning during monsoon',
      'do I need to clean my dog’s paws after every walk',
      'can I use human soap on dog paws',
    ],
    related: ['best-dog-paw-cleaner-in-india', 'spearmint-and-sea-salt-scent-notes', 'why-is-my-dog-licking-its-paws'],
    products: ['paw-cleaner'],
  },
  {
    slug: 'santal-a-primer',
    title: 'Santal: a primer.',
    seoTitle: 'Sandalwood Oil in Pet Shampoo: A Primer | Furrytail',
    description:
      'What sandalwood oil is, how it’s distilled from Santalum album heartwood, natural vs synthetic sandalwood, GC-MS and IFRA, and what it means in pet shampoo.',
    excerpt:
      'Sandalwood has been used in personal care for centuries. What it actually is, how the oil is made, what the skin research does and doesn’t show, and why we chose it as the anchor for our first fragrance. Steam-distilled heartwood, GC-MS, IFRA compliance, and the question of synthetic alternatives.',
    ogDescription:
      'Santal is not simply a fragrance name. It is a formulation decision.',
    category: 'Fragrance',
    readTime: '7 min read',
    datePublished: '2026-10-06',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/santal-primer/main.webp',
      width: 1024,
      height: 559,
      alt: 'A small glass bottle of sandalwood oil beside pieces of sandalwood heartwood on a travertine slab',
    },
    cardImageSrc: '/journal_santal.webp',
    keywords: [
      'sandalwood oil',
      'Santalum album wood oil',
      'natural vs synthetic sandalwood',
      'is sandalwood oil good for skin',
      'sandalwood dog shampoo',
      'IFRA compliance',
      'GC-MS sandalwood',
    ],
    related: ["fig-and-neroli-scent-notes", "violet-leaf-and-muslin-scent-notes", "reading-the-inci-list"],
    products: ['gentle-daily-shampoo-santal-white-tea'],
  },
  {
    slug: 'ticks-fleas-and-the-indian-dog',
    title: 'Ticks, fleas & the Indian dog.',
    seoTitle: 'Tick & Flea Prevention for Dogs in India | Furrytail',
    description:
      'Where Indian dogs pick up ticks, why grooming isn’t parasite control, how to remove a tick safely, and a five-step tick and flea prevention routine.',
    excerpt:
      'The tick you can see is only part of the story. Where Indian dogs actually encounter ticks, why grooming isn’t parasite control, what to do when you find one, and a five-step routine built around exposure.',
    ogDescription:
      'Don’t build your parasite routine around the tick you can see. Build it around the exposure you can manage.',
    category: 'Care',
    readTime: '7 min read',
    datePublished: '2026-10-03',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/ticks-fleas-indian-dog/main.webp',
      width: 1431,
      height: 805,
      alt: 'A woman walking her golden retriever along a rain-washed path through a green city park',
    },
    keywords: [
      'tick prevention for dogs',
      'flea prevention for dogs',
      'ticks on dogs India',
      'can indoor dogs get ticks',
    ],
    related: ["how-to-remove-ticks-from-a-dog", "best-anti-tick-spray-for-dogs-in-india", "natural-tick-repellents-for-dogs"],
    products: ['anti-tick-flea-spray', 'paw-cleaner'],
  },
  {
    slug: 'how-often-should-you-bathe-your-dog',
    title: 'How often should you bathe your dog?',
    seoTitle: 'How Often Should You Bathe Your Dog? | Furrytail',
    description:
      'There is no universal dog bath schedule. How coat type, lifestyle, outdoor exposure, skin health and the Indian climate decide how often to bathe your dog.',
    excerpt:
      'The question isn’t monthly. Coat, lifestyle, outdoor exposure, skin health and climate tell you far more than a calendar does. When to brush, when to clean the paws, and when a full bath actually makes sense.',
    ogDescription: 'The question isn’t monthly. It’s whether your dog needs a bath today.',
    category: 'Grooming',
    readTime: '7 min read',
    datePublished: '2026-10-03',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/how-often-bathe-dog/main.webp',
      width: 1234,
      height: 1274,
      alt: 'A dog being gently bathed in a bright, minimal bathroom',
    },
    keywords: [
      'how often should you bathe your dog',
      'dog bathing frequency',
      'how often to bathe a dog in India',
      'can I bathe my dog every week',
      'dog grooming routine',
      'gentle dog shampoo',
    ],
    related: ["dog-dandruff-and-dry-skin", "how-to-dry-a-dog-after-a-bath", "how-to-bathe-a-dog-at-home"],
    products: [
      'gentle-daily-shampoo-santal-white-tea',
      'gentle-daily-shampoo-fig-neroli',
      'gentle-daily-shampoo-violet-leaf-muslin',
      'paw-cleaner',
      'dry-foam-shampoo',
    ],
  },
  {
    slug: 'reading-the-inci-list',
    title: 'Reading the INCI list.',
    seoTitle: 'How to Read a Pet Shampoo Ingredient (INCI) List | Furrytail',
    description:
      'What INCI means, how to read a pet-care ingredient list without memorising it, and why “natural” is a description rather than a safety verdict.',
    excerpt:
      'Every ingredient has two names. The one you know. The one on the label. A field guide to decoding what is actually in your pet’s products: what to look for, what to question, and what the jargon means in plain language.',
    ogDescription: 'The front tells you the story. The back tells you the formulation.',
    category: 'Guide',
    readTime: '6 min read',
    datePublished: '2026-09-29',
    dateModified: '2026-10-23',
    image: {
      src: '/images/journal/reading-inci-list/main.webp',
      width: 1024,
      height: 1024,
      alt: 'A person reading the ingredient list printed on a botanical skincare label',
    },
    cardImageSrc: '/journal_label.webp',
    keywords: [
      'INCI list meaning',
      'how to read pet shampoo ingredients',
      'dog shampoo ingredient list',
      'are essential oils safe for cats',
      'natural pet shampoo ingredients',
    ],
    related: ['what-does-natural-mean-in-pet-care', 'what-we-found-in-most-pet-shampoos', 'the-nothing-list'],
    products: ['gentle-daily-shampoo-santal-white-tea', 'anti-tick-flea-spray'],
  },
  {
    slug: 'the-monsoon-ritual',
    title: 'The monsoon ritual.',
    seoTitle: 'Monsoon Dog Grooming Guide: Paws, Drying & Ticks | Furrytail',
    description:
      'A practical monsoon grooming routine for dogs in Mumbai, Chennai and Bengaluru: paw cleaning, drying a wet coat, bathing frequency and tick prevention.',
    excerpt:
      'Mumbai, Chennai, Bangalore: monsoon season and a wet dog are a grooming challenge. What to use, when, and in what order: paw cleaning, drying, the question of bathing frequency, and consistent tick prevention.',
    ogDescription:
      'Four wet paws, a damp coat and mud between the toes: what monsoon grooming actually requires, and what it doesn’t.',
    category: 'Seasonal',
    readTime: '4 min read',
    datePublished: '2026-09-26',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/monsoon-ritual/main.webp',
      width: 1024,
      height: 559,
      alt: 'A man in a raincoat drying a wet golden retriever by the front door after a monsoon walk',
    },
    cardImageSrc: '/journal_monsoon.webp',
    keywords: [
      'monsoon dog care',
      'monsoon grooming for dogs',
      'how to clean dog paws after walk',
      'ticks in monsoon',
      'dog paw cleaner',
      'bathing dog in monsoon',
    ],
    related: ['paw-cleaner-for-dogs-post-walk-paw-care', 'summer-dog-care-india', 'ticks-fleas-and-the-indian-dog'],
    products: ['paw-cleaner', 'anti-tick-flea-spray', 'refreshing-mist', 'dry-foam-shampoo'],
  },
  {
    slug: 'the-probiotic-question',
    title: 'The probiotic question.',
    seoTitle: 'Probiotic Pet Shampoo: What It Really Means | Furrytail',
    description:
      'What “probiotic” means on a pet shampoo bottle: Leuconostoc/Radish Root Ferment Filtrate, the skin microbiome, and why preservation is a formulation decision.',
    excerpt:
      'Leuconostoc/Radish Root Ferment Filtrate. How a fermentation-derived ingredient fits into a shampoo’s preservation system, what the skin-microbiome research does and doesn’t show, and how to read a probiotic claim.',
    ogDescription:
      'What “probiotic” actually means on a pet shampoo bottle, and why preservation is a formulation decision, not a marketing claim.',
    category: 'Ingredients',
    readTime: '6 min read',
    datePublished: '2026-09-08',
    dateModified: '2026-10-15',
    image: {
      src: '/images/journal/probiotic-question/main.webp',
      width: 1200,
      height: 675,
      alt: 'A golden retriever beside a veterinarian, with a gut microbiome analysis chart and magnified bacteria on screen',
    },
    cardImageSrc: '/journal_probiotic.webp',
    keywords: [
      'probiotic dog shampoo',
      'probiotic pet shampoo',
      'Leuconostoc/Radish Root Ferment Filtrate',
      'Leucidal Liquid',
      'dog skin microbiome',
      'preservative-free dog shampoo',
    ],
    related: ['reading-the-inci-list', 'what-we-found-in-most-pet-shampoos', 'how-often-should-you-bathe-your-dog'],
    products: [
      'gentle-daily-shampoo-santal-white-tea',
      'gentle-daily-shampoo-fig-neroli',
      'gentle-daily-shampoo-violet-leaf-muslin',
    ],
  },
  {
    slug: 'what-we-found-in-most-pet-shampoos',
    title: 'What We Found in Most Pet Shampoos.',
    seoTitle: 'Pet Shampoo Ingredients: What We Found | Furrytail',
    description:
      'A closer look at pet shampoo ingredients: surfactants, fragrance, preservatives, essential oils and what a well-formulated dog or cat shampoo should do.',
    excerpt:
      'A shampoo can lather beautifully and still leave you with questions. We looked past the front label and into the formulation: cleansing agents, preservatives, fragrance, skin compatibility and the choices that matter.',
    ogDescription:
      'A closer look at pet shampoo ingredients, surfactants, fragrance, preservatives and what a considered formula should actually do.',
    category: 'Formulation',
    readTime: '5 min read',
    datePublished: '2026-08-26',
    dateModified: '2026-10-23',
    image: {
      src: '/images/journal/what-we-found/main.webp',
      width: 1184,
      height: 864,
      alt: 'Furrytail Gentle Daily Shampoo beside a folded towel, a ceramic vase and violet leaves',
    },
    keywords: [
      'pet shampoo ingredients',
      'best dog shampoo ingredients',
      'sulphate-free dog shampoo',
      'can cats use dog shampoo',
      'essential oils in pet shampoo',
      'mild surfactant dog shampoo',
    ],
    related: ['reading-the-inci-list', 'the-nothing-list', 'the-probiotic-question'],
    products: [
      'gentle-daily-shampoo-santal-white-tea',
      'gentle-daily-shampoo-fig-neroli',
      'gentle-daily-shampoo-violet-leaf-muslin',
    ],
  },
];

export const FEATURED_SLUG = 'what-we-found-in-most-pet-shampoos';

export function getArticle(slug: string): JournalArticle {
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) throw new Error(`Unknown journal article: ${slug}`);
  return article;
}

export function articlePath(slug: string): string {
  return `/journal/${slug}`;
}

export function getRelatedArticles(slug: string): JournalArticle[] {
  return getArticle(slug).related.map(getArticle);
}

/** Articles that discuss a product, newest first - for product-page links. */
export function getArticlesForProduct(productSlug: string): JournalArticle[] {
  return JOURNAL_ARTICLES.filter((a) => a.products.includes(productSlug));
}

/** Long-form date for the article header, e.g. "3 October 2026". */
export function formatArticleDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Full Next.js metadata for an article page, built from the registry. */
export function articleMetadata(slug: string): Metadata {
  const a = getArticle(slug);
  const path = articlePath(slug);
  const ogImage = { url: a.image.src, width: a.image.width, height: a.image.height, alt: a.image.alt };
  const ogTitle = a.ogTitle ?? a.title.replace(/\.$/, '');
  return {
    title: a.seoTitle,
    description: a.description,
    // One meta author naming both, matching the byline (repeated author tags are
    // often read as just the first).
    authors: [{ name: ARTICLE_AUTHORS.map((a) => a.name).join(' & ') }],
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: PUBLISHER_NAME,
      locale: 'en_IN',
      title: ogTitle,
      description: a.ogDescription,
      publishedTime: a.datePublished,
      modifiedTime: a.dateModified,
      section: a.category,
      tags: a.keywords,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: a.ogDescription,
      images: [a.image.src],
    },
  };
}
