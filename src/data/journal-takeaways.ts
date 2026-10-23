// "Key takeaways" for each journal article, shown in a box above the article
// body. The answer comes first, so readers - and the AI answer engines that
// quote articles - get the conclusion without scrolling.
//
// Each line restates something the article itself says. Don't introduce new
// claims here: if a takeaway needs a fact, the fact belongs in the article
// first. Keep 3-4 lines, one sentence each.

export const JOURNAL_TAKEAWAYS: Record<string, string[]> = {
  // ── Fragrance series ─────────────────────────────────────────────────────
  'santal-a-primer': [
    'Sandalwood oil is steam-distilled from the heartwood of Santalum album; its scent comes mainly from α- and β-santalol.',
    'Natural sandalwood oil is a complex botanical mixture; synthetic sandalwood aroma chemicals copy only parts of its scent.',
    'Skin research on sandalwood oil is real but limited, and should not be read as a veterinary treatment claim.',
    'Check the INCI name: Santal & White Tea lists Santalum Album oil, with GC-MS documentation and IFRA compliance.',
  ],
  'fig-and-neroli-scent-notes': [
    'Neroli is steam-distilled from the blossom of the bitter orange tree - it smells floral, not like orange juice.',
    'Fig brings a soft, green, slightly milky middle note that keeps the scent fresh rather than sweet.',
    'Fig & Neroli is the freshest of the three Gentle Daily Shampoos; only the fragrance differs between them.',
    'The scent is IFRA-compliant, has no synthetic fragrance and stays close to the coat for up to 48 hours.',
  ],
  'violet-leaf-and-muslin-scent-notes': [
    'Violet leaf smells green and fresh - cut stems and cucumber - unlike the sweet, powdery violet flower.',
    'The muslin note adds a soft, clean-cotton finish as the coat dries.',
    'Violet Leaf & Muslin is the softest, most skin-close of the three Gentle Daily Shampoos.',
    'Like all three, it is made for dogs and cats, with no synthetic fragrance.',
  ],
  'hinoki-and-bamboo-scent-notes': [
    'Hinoki is the Japanese cypress used for traditional bathtubs; its wood oil smells clean, bright and lightly woody.',
    'Bamboo and tea leaf keep the scent airy, so a refreshed coat smells washed rather than perfumed.',
    'The Dry Foam Shampoo is a no-rinse, leave-on safe foam for dogs and cats: 4–6 sprays, massage, dry in 60–90 seconds.',
    'It is for between baths - it does not replace a full bath when a pet is genuinely dirty.',
  ],
  'spearmint-and-sea-salt-scent-notes': [
    'Spearmint is softer and greener than menthol-heavy peppermint, giving the Paw Cleaner a cool, gentle finish.',
    'Salt and baking soda help neutralise the slightly sour smell that builds up on paws.',
    'A faint "corn chip" smell from paws is common; redness, swelling or constant licking needs a vet.',
    'The Paw Cleaner is formulated without anything unsafe if licked, and is for dogs only.',
  ],
  'yuzu-and-white-musk-scent-notes': [
    'Yuzu is a Japanese citrus that opens bright and sparkling, between grapefruit, mandarin and lime.',
    'The white musk comes from ambrette seed, a plant musk - warm and skin-close, it lingers after the citrus lifts.',
    'Refreshing Mist is water-based and IFRA-compliant: 3–5 sprays from 25 cm, for dogs only.',
    'A fragrance freshens a clean coat; it does not fix the cause of a smell that keeps coming back.',
  ],
  'vetiver-and-cypress-scent-notes': [
    'Vetiver is khus - the root behind India’s cooling summer screens - with an earthy, woody, rain-on-soil scent.',
    'Defense pairs vetiver root oil with hinoki cypress leaf oil, eucalyptus and neem.',
    'It helps deter ticks and fleas through scent; it does not kill or remove ticks and is not a treatment.',
    'Apply 6–8 sprays from 20 cm before walks and let it dry; it is for dogs only, and ask your vet about puppies.',
  ],

  // ── Breeds ───────────────────────────────────────────────────────────────
  'labrador-grooming-at-home': [
    'Labradors have a short double coat that sheds all year - brush two or three times a week, daily in shedding season.',
    'Bathe roughly every four to eight weeks with a mild, sulphate-free dog shampoo; more often strips protective oils.',
    'Dry the undercoat right down to the skin after every bath or swim - that is where damp-dog smell starts.',
    'Never shave a Labrador in summer; brush out the loose undercoat instead.',
  ],
  'german-shepherd-grooming-at-home': [
    'German Shepherds shed lightly all year and "blow" their undercoat about twice a year.',
    'Brush three or four times a week with a slicker and undercoat rake, and daily while the coat is blowing.',
    'Bathe every six to eight weeks after a thorough brush-out, and rinse longer than feels necessary.',
    'Dry the dense undercoat fully, and never shave a double coat.',
  ],
  'pomeranian-grooming-at-home': [
    'Pomeranians mat from the inside out, so line brush down to the skin three or four times a week.',
    'Bathe every three to four weeks, always after a full brush-out - water tightens mats.',
    'Blow-dry on a cool setting while brushing outward; it prevents mats and gives the coat its volume.',
    'Never shave a Pomeranian - the double coat may not grow back properly.',
  ],
  'golden-retriever-grooming-at-home': [
    'Brush a Golden two or three times a week, and daily during heavy shedding, with an undercoat rake and comb.',
    'Bathe when the coat genuinely needs it, then dry right down to the skin.',
    'Shaving a double-coated Golden is not recommended - the coat protects against heat and sun.',
    'Check ears weekly and look for ticks after walks; persistent itching or smell needs a vet.',
  ],
  'shih-tzu-grooming-at-home': [
    'Brush and comb a Shih Tzu daily down to the skin to stop mats forming.',
    'Bathe when the coat needs it with a mild, conditioning dog shampoo, after brushing out every tangle.',
    'Dry the coat completely, and clean the face, eyes and paws regularly.',
    'A professional trim every four to eight weeks makes home care much easier.',
  ],
  'can-you-bathe-a-cat': [
    'Yes, you can bathe a cat, but most healthy cats rarely need it because they groom themselves.',
    'Baths help most for long-haired, older or less mobile cats, or a cat that has got into something.',
    'Brush first, and use only a shampoo formulated for cats - many dog products are not.',
    'Between baths, brushing, a damp cloth and a waterless dry shampoo made for cats keep the coat clean.',
  ],
  'persian-cat-grooming-at-home': [
    'Comb a Persian every day to the skin with a wide-toothed metal comb, then a fine one.',
    'Many Persians need a bath every four to six weeks, with a shampoo made for cats.',
    'Wipe tear stains gently with a damp cloth; red, swollen or weeping eyes need a vet.',
    'Never cut out mats with scissors - tight mats are a job for a groomer or vet.',
  ],

  // ── Care ─────────────────────────────────────────────────────────────────
  'calm-grooming-for-anxious-pets': [
    'No shampoo or mist treats anxiety, but a gentler routine makes bath time calmer.',
    'A mild, skin-close scent is kinder to a pet’s sensitive nose than heavy perfume.',
    'Bathe when your pet is tired, use a non-slip mat and lukewarm water from a jug, and reward often.',
    'For pets who can’t face a bath, a waterless dry foam avoids the tub; ongoing anxiety needs a vet.',
  ],
  'puppy-first-bath-and-grooming-basics': [
    'Ask your vet when to start; many suggest waiting until a puppy is about eight weeks old and settled in.',
    'Until then, spot-clean with a warm cloth and brush daily to build grooming habits.',
    'Use shallow, lukewarm water and a gentle pet shampoo - never human or baby shampoo.',
    'Drying matters most: keep the puppy warm until the coat is dry to the skin.',
  ],
  'dog-dandruff-and-dry-skin': [
    'Everyday dog dandruff often comes from over-washing, harsh or human shampoo, poor rinsing or dry weather.',
    'Brushing, gentler and less frequent baths, lukewarm water and thorough rinsing usually help.',
    'Itching, redness, scabs, hair loss, a strong smell or flakes that move need a vet.',
    'A gentle daily shampoo supports the skin; it is not a medicated dandruff treatment.',
  ],
  'how-to-clean-dog-ears-at-home': [
    'Check your dog’s ears weekly: healthy ears are pale pink, clean and smell of very little.',
    'Wipe only the visible outer ear with a soft pad; never push cotton buds into the ear canal.',
    'Keep water and shampoo out of the ears at bath time, and dry them after every bath or swim.',
    'Head-shaking, redness, dark wax, discharge or a sour smell need a vet.',
  ],
  'how-to-dry-a-dog-after-a-bath': [
    'Dry means dry to the skin: a damp undercoat causes wet-dog smell, matting and irritated skin.',
    'Squeeze water out, let your dog shake, then press-dry with absorbent towels instead of rubbing.',
    'Use a pet dryer, or a human dryer only on the coolest setting, held well away and kept moving.',
    'No dryer? Use several towels in a warm, draught-free room and brush while the coat dries.',
  ],
  'how-to-bathe-a-dog-at-home': [
    'Brush first, then wet the coat right down to the skin with lukewarm water.',
    'Lather a gentle pet shampoo slowly from neck to tail - expect less foam - and give it two passes.',
    'Rinse until the water runs clean; leftover shampoo is a common cause of itchy skin.',
    'Dry thoroughly, checking the undercoat, belly, armpits and between the toes.',
  ],
  'how-often-should-you-bathe-your-dog': [
    'There is no universal bathing schedule; coat type, lifestyle, skin health and climate decide it.',
    'Many healthy dogs need occasional rather than frequent baths - over-bathing can affect the skin.',
    'Between baths, brushing, paw cleaning and a dry bath keep most dogs fresh.',
    'Dogs with skin conditions should follow their vet’s bathing advice.',
  ],
  'dry-bath-vs-wet-bath-for-dogs': [
    'A wet bath properly cleans a dirty coat and skin; a dry bath refreshes a coat that is oily or stale.',
    'A dry bath uses a waterless, no-rinse foam or spray - no tub, no towelling.',
    'Use dry shampoo between bath days; it does not replace a wet bath when the coat is genuinely dirty.',
    'If you need dry shampoo every day to hide a smell, look for the source instead.',
  ],
  'can-i-use-human-shampoo-on-my-dog': [
    'Human shampoo isn’t recommended for dogs: it is made for human skin, which has a different pH.',
    'One wash with a mild human shampoo is unlikely to cause lasting harm - rinse well and watch the skin.',
    'Baby shampoo is gentler but still made for people; it is an emergency option, not a dog shampoo.',
    'Never use human shampoo on cats or puppies.',
  ],
  'best-dog-shampoo-in-india': [
    'There is no single best dog shampoo in India - pick the one made for the job: a daily wash, ticks, itching, shedding or a no-rinse clean.',
    'For regular baths and sensitive skin, choose a mild, sulphate-free, pH-balanced shampoo such as Furrytail Gentle Daily Shampoo.',
    'Himalaya Erina-EP is the best-selling tick and flea shampoo on Amazon.in, but a shampoo only works on bath day - ask your vet about a preventive.',
    'Medicated shampoos with ketoconazole, chlorhexidine or benzoyl peroxide are for vet-diagnosed conditions, not routine baths.',
  ],
  'how-to-choose-a-dog-shampoo': [
    'There is no single best dog shampoo - match the formula to your dog’s coat, skin, age and climate.',
    'Look for a full INCI list, mild sulphate-free cleansers, a pet-appropriate pH and built-in conditioning.',
    'Be wary of big claims; a grooming shampoo is not a medicated treatment.',
    'Only use a shampoo on a cat if it is formulated for cats too.',
  ],
  'why-your-dog-still-smells-after-a-bath': [
    'A dog that smells after a bath is often still damp under the surface, or has shampoo left in the coat.',
    'The smell may come from bedding, a collar, the ears or the skin rather than the coat.',
    'Don’t simply bathe again: dry thoroughly, rinse well and clean the bedding first.',
    'A smell that keeps returning, especially with itching or ear trouble, needs a vet.',
  ],
  'how-to-get-rid-of-dog-smell-in-house': [
    'Clean the source, not the air: wash dog bedding weekly and dry it fully, ideally in sunlight.',
    'Vacuum sofas and rugs often and clean accidents with an enzyme cleaner.',
    'Fix damp - wet coats and humidity are behind much of the smell.',
    'A coat mist freshens a clean dog; it does not remove the cause of a smell.',
  ],
  'why-is-my-dog-licking-its-paws': [
    'A little paw licking is normal grooming; constant licking, redness, swelling or limping is not.',
    'Common causes include dirt, moisture between the toes, allergies, parasites, infection, pain or boredom.',
    'Licking one paw often points to a local problem such as a cut or something stuck.',
    'Clean and dry paws after walks, and see your vet if licking continues.',
  ],
  'dog-hair-fall-vs-shedding': [
    'Most hair loss is normal shedding, especially in double-coated breeds, which shed all year.',
    'Even shedding with a full coat and healthy skin is normal; bald patches, sores or itching are not.',
    'Brush regularly with the right tool, bathe when needed and dry thoroughly.',
    'Shaving a double coat doesn’t stop shedding and removes its protection.',
  ],
  'best-dog-paw-cleaner-in-india': [
    'The best dog paw cleaner depends on the job: a no-rinse foam for everyday walks, a washer cup for mud, wipes on the go and a balm for dry pads.',
    'For daily city walks, choose a gentle no-rinse foam such as Furrytail Paw Cleaner, made to be used after every walk.',
    'The Dexas MudBuster washer cup is the most-reviewed paw cleaner on Amazon.in and suits muddy monsoon paws.',
    'Dry between the toes after cleaning, and see a vet for constant licking, redness, limping or bleeding pads.',
  ],
  'paw-cleaner-for-dogs-post-walk-paw-care': [
    'Paw care should be proportionate: inspect after every walk, clean when paws are muddy, wet or dirty.',
    'Clean between the pads and toes, then dry carefully - especially in the monsoon.',
    'A paw cleaner is for targeted cleaning, not a miniature bath; over-cleaning can irritate some dogs.',
    'Embedded objects, injuries or persistent licking need a vet.',
  ],
  'best-anti-tick-spray-for-dogs-in-india': [
    'Tick sprays either kill ticks (fipronil, for infestations, as your vet directs) or help deter them (plant-based, for use before walks).',
    'Vivaldis Vi-Fi Forte is the most-reviewed tick spray on Amazon.in; for daily use before walks, choose a pesticide-free repellent such as Furrytail Defense.',
    'No spray replaces a vet-recommended preventive tablet or spot-on in tick-heavy areas.',
    'Check your dog after every walk, and never use a dog tick product on a cat unless the label says it is for cats.',
  ],
  'best-dry-shampoo-for-dogs-in-india': [
    'A good dry shampoo is a no-rinse formula made for pets that lifts oil and odour, not just a scent.',
    'Natural Remedies Fresh Me Up is the most-reviewed waterless foam on Amazon.in; for a clean, quiet foam for dogs and cats, choose one with no synthetic fragrance, such as Furrytail Dry Foam Shampoo.',
    'Foams reach the skin more easily than sprays, especially on thick or double coats.',
    'A dry bath is for between baths: mud, skin problems and lingering smells still need water or a vet.',
  ],
  'best-cat-shampoo-in-india': [
    'Most healthy short-haired cats rarely need a bath; long-haired, older or unwell cats may.',
    'Use only a shampoo made for cats, and never a dog tick product unless it is labelled for cats, as some contain permethrin.',
    'Zoivane Extra White is the most-reviewed cat shampoo on Amazon.in; for a gentle everyday wash in homes with cats and dogs, choose a mild, pH-balanced shampoo with no synthetic fragrance, such as Furrytail Gentle Daily Shampoo.',
    'Rinse thoroughly, because whatever stays on the coat gets groomed off.',
  ],
  'best-shampoo-for-shih-tzu-in-india': [
    'A Shih Tzu is bathed every three to four weeks, so the shampoo needs to be gentle enough to use that often.',
    'Foodie Puppies Oh My Dog Detangling is the most-reviewed long-coat shampoo; for frequent baths and sensitive skin, choose a mild, pH-balanced shampoo with no synthetic fragrance, such as Furrytail Gentle Daily Shampoo.',
    'Brush out every tangle before the bath, because water tightens mats.',
    'Rinse thoroughly and dry right down to the skin.',
  ],
  'best-shampoo-for-labrador-in-india': [
    'A Labrador needs a bath only every four to eight weeks, with a shampoo that cleans without stripping its water-resistant coat.',
    'Himalaya Erina Coat Cleanser is one of the most-reviewed routine shampoos; for a gentle regular wash with no synthetic fragrance, choose one such as Furrytail Gentle Daily Shampoo.',
    'No shampoo stops normal shedding; brushing does more.',
    'Dry the undercoat and ears thoroughly, as dampness is the main cause of the "wet Lab" smell.',
  ],
  'best-shampoo-for-golden-retriever-in-india': [
    'A Golden Retriever needs a gentle shampoo that reaches the skin through a long double coat and rinses out completely.',
    'Wahl Oatmeal is the most-reviewed dog shampoo on Amazon.in; for a gentle regular wash with no synthetic fragrance, choose one such as Furrytail Gentle Daily Shampoo.',
    'Comb out the feathering before the bath and dry completely, especially in humid weather.',
    'Hot spots and persistent itching need a vet, not just a new shampoo.',
  ],
  'best-shampoo-for-german-shepherd-in-india': [
    'Most German Shepherds need a bath only every six to eight weeks; brushing does most of the cleaning.',
    'Himalaya Erina Coat Cleanser and Wahl Shed Control are popular; for a gentle occasional wash with no synthetic fragrance, choose one such as Furrytail Gentle Daily Shampoo.',
    'Rake out the undercoat before the bath, rinse twice and dry completely.',
    'Never shave a double coat; it protects against heat as well as cold.',
  ],
  'best-puppy-shampoo-in-india': [
    'Wait until your puppy is old enough for the shampoo label, often 12 weeks, and ask your vet about younger puppies.',
    'Himalaya Erina Puppy and earthbath Ultra-Mild are popular puppy shampoos; Furrytail Gentle Daily Shampoo suits puppies over 12 weeks and stays right into adulthood.',
    'Keep the first baths short, warm and calm, with the face kept dry.',
    'Itching in a puppy can mean fleas, mites or an allergy, so see your vet.',
  ],
  'how-to-remove-ticks-from-a-dog': [
    'Grip the tick close to the skin with fine-tipped tweezers or a tick hook and pull straight out with steady pressure.',
    'Never burn, squeeze, smother or twist a tick, or use kerosene or petrol.',
    'Ticks deep in the ear canal, many ticks, or signs of tick fever need a vet.',
    'There is no permanent fix: combine a vet preventive, a repellent before walks, checks after walks and treating your home.',
  ],
  'best-dry-shampoo-for-cats-in-india': [
    'Most healthy cats rarely need a bath; a dry shampoo helps long-haired, older or water-shy cats between baths.',
    'Burt’s Bees Waterless Cat Shampoo is the most-reviewed cat-specific option; for a quiet foam with no synthetic fragrance, made for cats and dogs, choose one such as Furrytail Dry Foam Shampoo.',
    'Foam is quieter than spray and easier to keep away from the face.',
    'If a cat suddenly stops grooming, see a vet rather than reaching for a dry shampoo.',
  ],
  'can-i-use-dog-shampoo-on-my-cat': [
    'Use a dog shampoo on a cat only if the label says it is made for cats too.',
    'Never use a dog flea or tick product on a cat unless it is labelled for cats: some contain permethrin, which can be fatal to cats.',
    'Drooling, twitching, tremors or a wobbly walk after a dog product is an emergency: see a vet immediately.',
    'In homes with both, a shampoo made for dogs and cats, such as Furrytail Gentle Daily Shampoo, is the simplest choice.',
  ],
  'why-does-my-cat-smell-bad': [
    'A healthy cat has almost no smell, so a smelly cat is telling you something.',
    'Common causes are a dirty bottom, dental disease, ear infections, skin problems and a cat that can’t groom itself.',
    'Brushing, spot-cleaning and a waterless foam made for cats help with coat smells; never use perfume on a cat.',
    'A new, strong or sudden smell needs a vet.',
  ],
  'cat-dandruff-and-greasy-fur': [
    'Dandruff and greasy fur usually mean a cat isn’t grooming properly, often because of weight, age, arthritis or illness.',
    'Flakes that turn reddish-brown on a damp tissue are flea dirt, not dandruff.',
    'Regular combing and a gentle waterless foam made for cats help; never cut mats close to the skin with scissors.',
    'A sudden change in the coat is a reason to see your vet.',
  ],
  'sulphate-free-dog-shampoo': [
    'Sulphates such as SLS and SLES are strong, high-foaming cleansers; sulphate-free shampoos use milder ones.',
    'A dog’s skin is thinner than ours with a higher pH, so a milder cleanser made for dogs is a sensible choice.',
    '“Sulphate-free” alone doesn’t make a shampoo gentle: check the whole ingredient list, pH and fragrance.',
    'Sulphate-free shampoo lathers less; wet to the skin, use two passes and rinse until the water runs clear.',
  ],
  'natural-origin-index-explained': [
    'A Natural Origin Index, calculated under ISO 16128-2, says how much of a formula comes from natural sources.',
    'Natural ingredients count as 1, derived natural ones for their natural share, non-natural ones as 0, weighted by amount.',
    'Water counts as natural, so compare percentages only when you know how each was calculated.',
    'The index is not a safety rating or certification, and 99.5% doesn’t mean nothing synthetic is inside.',
  ],
  'the-nothing-list': [
    'The Nothing List is the “what’s out” panel on every Furrytail box, word for word per product.',
    'The shampoos leave out sulphates, parabens, MIT, synthetic preservatives and synthetic fragrance.',
    'The Anti-Tick & Flea Spray leaves out permethrin, synthetic pyrethroids, DEET, fipronil and synthetic pesticides; it helps deter, not treat.',
    'The list doesn’t mean chemical-free: every formula is 99.5% natural origin under ISO 16128-2, with the full ingredient list on the back.',
  ],
  'cat-hair-fall-vs-shedding': [
    'Most cat hair fall is normal shedding, and indoor cats in India often shed all year.',
    'Bald patches, red or scabby skin, over-grooming or round patches of hair loss need a vet.',
    'No shampoo stops normal shedding; regular brushing makes the biggest difference.',
    'Persians need daily combing so loose hair doesn’t mat.',
  ],
  'ticks-fleas-and-the-indian-dog': [
    'Tick prevention works best as regular checks plus vet-recommended parasite control.',
    'Indian dogs meet ticks in cities and villages alike; indoor dogs can get ticks too.',
    'Ordinary grooming shampoo is not a tick preventive; a repellent spray helps deter, not treat.',
    'Remove ticks carefully close to the skin, and see a vet for heavy infestations or illness.',
  ],
  'natural-tick-repellents-for-dogs': [
    'A natural repellent helps make your dog less attractive to ticks; it does not kill ticks or treat disease.',
    'Vetiver, cypress and neem make sense in a formulated product; lemon juice, vinegar and camphor do not.',
    'Combine a repellent before walks with checks after every walk and the prevention your vet recommends.',
    'Check ears, neck, armpits, between the toes, the groin and around the tail.',
  ],
  'neem-and-coconut-oil-for-dogs': [
    'Neem is most reliable in a formulated product; don’t apply raw neem oil neat.',
    'A thin layer of coconut oil can soften dry paw pads, but too much makes a coat greasy - and dogs lick it off.',
    'Homemade shampoos are hard to get right: wrong pH, hard to rinse and no preservation.',
    'Camphor, kerosene and strong home-mixed oil blends should never be used on dogs.',
  ],
  'best-dog-deodorant-spray-in-india': [
    'The best dog deodorant spray is a light, water-based spray made for pets, used on a clean, dry coat.',
    'Arm & Hammer is the most-reviewed spray and Himalaya FreshCoat suits a no-rinse freshen-up; for a light, skin-close daily scent, choose one with no synthetic fragrance, such as Furrytail Refreshing Mist.',
    'Use 3-5 sprays from about 25 cm, away from the face, and never human perfume or deodorant.',
    'A spray cannot fix a dog that smells again soon after a bath - check ears, teeth, anal glands, skin, a damp coat and bedding.',
  ],
  'is-dog-perfume-safe': [
    'A perfume made for dogs, used lightly on a clean coat and away from the face, is generally fine.',
    'Human perfume is a bad idea: often high in alcohol and far too strong for a dog’s nose.',
    'Look for a water base, IFRA compliance, a full ingredient list and a light scent.',
    'A fragrance doesn’t fix a smell - find and clean the source first.',
  ],

  // ── Formulation & ingredients ────────────────────────────────────────────
  'what-we-found-in-most-pet-shampoos': [
    'A shampoo is a formulation, not a list of fashionable ingredients - judge the whole system.',
    'Strong detergent systems can dry or irritate skin; lots of lather is not a sign of a better clean.',
    '"Natural" is not the same as well formulated, and fragrance deserves careful thought.',
    'A dog shampoo should only be used on cats if it is labelled for cats too.',
  ],
  'reading-the-inci-list': [
    'INCI is the standard system for naming cosmetic ingredients on a label.',
    'Ingredients are generally listed from highest to lowest concentration, with exceptions below about 1%.',
    'A chemical-sounding name is not a reason to panic, and "natural" is not automatically safer.',
    'Read the cleansers, conditioners, preservatives and fragrance together, then check the directions.',
  ],
  'the-probiotic-question': [
    '"Probiotic" on a pet shampoo can mean live microorganisms or fermentation-derived ingredients - ask which.',
    'In Furrytail shampoos, Leuconostoc/Radish Root Ferment Filtrate is part of the preservation system.',
    'Topical probiotics are being studied, but they have not been shown to restore a dog’s skin microbiome universally.',
    'Shampoo probiotics are not the same as oral probiotics.',
  ],
  'what-does-natural-mean-in-pet-care': [
    '"Natural" describes ingredient origin under a defined framework - not safety or efficacy.',
    'The ISO 16128-2 Natural Origin Index measures natural-origin content; it does not certify a product as safe.',
    'Synthetic ingredients are not automatically bad; identity, concentration and use matter.',
    'Look for a full ingredient list, clear claims and directions on the label.',
  ],

  // ── Seasonal & travel ────────────────────────────────────────────────────
  'summer-dog-care-india': [
    'Walk early in the morning and after sunset, and test pavements with the seven-second hand test.',
    'Keep water and shade available, brush out loose undercoat and don’t shave a double coat.',
    'Bathe only when needed, with cool to lukewarm water, and dry thoroughly.',
    'Learn the signs of heatstroke - it is an emergency.',
  ],
  'winter-dog-care-india': [
    'Give your dog a warm bed off the floor; small, short-coated, young and old dogs may need a sweater.',
    'Shorten walks on smoggy days and see a vet for coughing or breathing trouble.',
    'Bathe less often in winter, in a warm room with lukewarm water, and dry completely.',
    'Use a dry bath between washes, and wipe and check the paws after walks.',
  ],
  'the-monsoon-ritual': [
    'Start with the paws: clean between the toes after muddy walks and dry them thoroughly.',
    'A wet dog doesn’t always need a bath - towel-dry and check the coat first.',
    'Monsoon doesn’t make weekly baths the default; over-bathing can affect the skin.',
    'Tick prevention should be consistent all year, not a rainy-day decision.',
  ],
  'diwali-pet-safety-tips': [
    'Walk your dog early, before the crackers start, and set up a quiet den in an inner room.',
    'Comforting a frightened pet is fine; never punish fear.',
    'Only give calming medication your vet prescribes - never human sedatives.',
    'Keep diyas, sweets and garlands out of reach, and keep cats indoors.',
  ],
  'travelling-with-your-pet-waterless-essentials': [
    'Waterless care - dry foam, a no-rinse paw cleaner, a tick repellent and a coat mist - covers most of a trip.',
    'Clean paws at every pit stop before your dog gets back in the car.',
    'Spray a repellent before walks in new places, and check for ticks afterwards.',
    'Only the Dry Foam Shampoo is made for cats; the other three are for dogs.',
  ],
};
