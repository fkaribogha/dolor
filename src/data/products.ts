import type { CurrencyCode, Product, ProductCategory } from "../types/store";

export const MONOGRAM_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBRM56RSWOgIS_MTEEppLs3bUH2Nwv6bmHDTnnWEv6P7lBthbK_GpXU4yx2uGR6Xt5x4BKgKx2QKtnJ5yC_EbHnKliHfEmYOydsipnfJ0_-ufomrUe9FyG0D_uaV4AxKyxby-spOrbVXwVFqvS71ffSXe1_pHM1lv4l5V7vsnKzW3ilMdINNo7b6ti6FGt0aKu6yB1XdcdIZrQX0nSThTHqJ0kPxwYTEFXJMM_dK7306AJcejsmqbMkhZk';

const IMG_OBSIDIAN_SUIT =
  'https://lh3.googleusercontent.com/aida/ALJJyrAzMbx9v2oYt3hLQil65iZHiPJwvamS4fKfN8JLZsbXBkq4a4Wh__4QmUjl24qTY34IzTvJo52xN1c5vSTMVtOZnH6ey3_QigykGwKZvy48VQCcWHjlJumSQCORgdI5JFYrv-yizLTXugLbf8zELZiYvIYJ5JK28P3wm0Lp2x5bJnufVuyDRuLPWiiDzsW47B0EZtlE3GNJxt19wuU1W_60YG8kX7UcbaWvyq4JRn1RhyfTOWvSNG3f5nBE7g';
const IMG_CAMEL_COAT =
  'https://lh3.googleusercontent.com/aida/ALJJyrCb_ynq6a3k2PZmMJJZMrAypmthSN801jlZ3nEFgjqDJBlj5B4iHFEFVnN9IoK6sEg6YNO11L2kwtIImJhP2_TMqUUWafjLvWaf-Y7Si3TzAW1_lMePhBOcHzmgpva51aWdReN6o-cJ8jbyaKa_rCLvG_sJGYVaZvHUYP4X8I7auIVUFBLQsTd3haZFVXNif1fWLgqNgybWBklHovS5AhJ0IyCxDH0zmmtA3EgrkceAMt3NI7s9Xmy8Ag';
const IMG_CAMEL_COAT_BACK =
  'https://lh3.googleusercontent.com/aida/ALJJyrCaOh-Fpps4yX297kRtMEi9APup4qejafUs8oMI9JRnY8RZ-MySNybnADZVDNBfLKcpg4F2n1zFGtHbbDKI11UR9RJi1Xf4138iyNmRaiCJP8h48Pjzk5aD7gTE0dK4QANCzpBSd72duahxXcWf14z6-AtpEHR6k296lHTKHZ1w-xGJ4AgnFwo8gysDxKoFqhzdvwWL1t-tk3CdbeekCM7zyJstOk8hUOW4TOiKvc9LWHb0VwNT3xfS5zwogmw';
const IMG_NAVY_BLAZER =
  'https://lh3.googleusercontent.com/aida/ALJJyrBtMEV2_uqxqRXYB4HnA6BB3gF1xiizcpb5cyXzrWeo9j4SiDVkF1dpHvjryioMH8NT8FfpwcrXQ6GK90l14lEPtKqKZs4DmWVNn2X4E_CJG7tClJ-Ny3AhODyIrB1tSplelHHzo1w9F68c7DO1bZWiKbfVoYKgE5ofz_xgBj9uq4IpQ35mFEPj-QaEV4E6vuWnAP5okdcLRvRaU2e6JWujLMMv4bT4qTU4I7tvrZtZKJteMf0SEYbh7oU';
const IMG_SILK_SHIRT =
  'https://lh3.googleusercontent.com/aida/ALJJyrDWOMzQQEGUkSbTFpb-4Xnj24ZMyesZy_6pJ1VnH_ldlGodY6vIbU8lDxSwtFqOpuH4M8J9d2OhoKu-F8ZNdxWPKfUFgC9n3jhUmdX_SGZKgcD-5tjxmLaA68J8P3JuRBrpjFLmC2OJdd9zv_GKDuoIITXw3TVj4fU84Huix-dPnQAPkpfC4fatyF2AdVKxgfCTcrMEoGc4Pa1bRug3pMTOD5Sbbvpd5lBf2D_RGaKfL3mfVgG6uBNvqg';
const IMG_WATCH =
  'https://lh3.googleusercontent.com/aida/ALJJyrBulOdiOuJl_Ep_l_j3Ml86-92L9CdQEDJQpfcuXU0N_MpXuPM8wtJtcnfLXhLh72tEbofl0hB2L1XK-NvxWf_QJbg5nHzDPS3PEjyNjR3630ETNwWiSP0dKEtIVOUiDaPCMIaqwT5U4SuFB3MoyeLYLefvhmhUqKFD382fzn1hWBzGt210zGnftJnpzGPcWQAM9Ls_o_Oxd_hk5jMaEy2Fr-dw19YLxvo0YVAm8CVRhe8AVe15ryeA0iIbU1aAr38';
const IMG_OUD =
  'https://lh3.googleusercontent.com/aida/ALJJyrAtIj7W73lI8N5yi7l2esJEJPtNrnIRdQ2AbwTKriaFtckMJCFylgbVCo0mEI-GEQEg-qpp2uGhxfW01MqQ114bCJh9_MOQYnQXo-ZL02ii3yXQar2H020G19cLIeyrSF6ccmjm1oS-fnibWc0fQA21MSgfnNPIlckUDCozt76uztZWr6WLhSOV4777Lr6xDSowyq60SEiUuuwDLJRwKpU4HgYM_jBQ9STpLH-8A1M7P70Hj4wUl-AKPmG_bg';
const IMG_SUNGLASSES =
  'https://lh3.googleusercontent.com/aida/ALJJyrBbP2tcDYLBlfmdKNDZqsxPe0DRxxuXjdm0KqZPo7k3IT5RiBxV3xJxrzBgwEVV1Pdng9h9XQVO7LwaRS04xejzOeeVKv-wp2ikKc-VTXE-svvJDrwsMRHfTjU1w2ntv5vfBq7n_U873lZFXVPCLbD_bgJCxgc1Z5ALdYwgKA2ULLRNDrkhF7-0og90bmZFiN9g6HKsw4E1tv_VBdewHSoUCKpGI2yK2PvLXUgAzwU88q7LlGWRReE1xw';
const IMG_TROUSERS =
  'https://lh3.googleusercontent.com/aida/ALJJyrBNLOSpjZjOHEotJ6iB9F-hrE4KX0Cl5JE-BAaHR9j0Z8hGUgrfzD2TfDm8U_sq-t7gdmXSoib08pbLtS8VD-M9nsbjnLSyeMBOWapb6HtnODMMPksvo684_ndq_C5EHAK-mjboM4qXNxwYT0CE0by1Uw5Spfk__Jx3XJnVzPwcm3H4wFxOQLbomutFao_AaemIc4K_emBEZ80Y2sUNUZq33oL9ebftxAm5PjxGiAOYam1D13o0-Fgt1hqsBumR';
const IMG_WEEKENDER =
  'https://lh3.googleusercontent.com/aida/ALJJyrA8dsPbLUa-88NAifJGQhkor8gz3rjQXd4ooBqJL93x9fndBu1ur9DHFjXN9bBoxuYoaLtcMPi1nxu4EljDCPFNij-oscr-KqA_2uHGHi3VqXmDs0jFPBWeCCK8mVlRE5l_VOcUxCHXzDl4Z738WF8P9Y58BOjRWbJUCpuT6vcHgM931mnlt25hBifzSTn95NoafMinuk6gDGknXq8lf3ZrST7EvvZdLqYfViOvEi1pPE8Z8O74HKV9oeBTxA';
const IMG_CIGAR_CASE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCtdd88c1DwkVk6uoZpwg_Elf6dxXSgz62_h9v5Q3kQHopwJYUw8Cny894Lrubwev_MaHVuZ2wcs9LHLtfvardIUmxfDbeb3PucxC-QTwA-rT06q7Os736kYKJ-S4YoLu7fcnyre34FxJN0P-F-XS7Askkt0h5zzkhKABCCb8RMkJ4FE3F64TlpQ0eQ-Eq0j7fzTJ2mEfXF4JwUwKJ7EnfpnFhPowQVMHk-ghdFAQVEFAFUCwmBHP-pPQ';
const IMG_LOAFERS =
  'https://lh3.googleusercontent.com/aida/ALJJyrDNRlSUz8GPOhk1DAyKdwzRnMsKv-y-FxE7LDrpdZ3W4ophit-reCLQ-Vod4fvICTixnw34BRjWhiGOgz-a8SOlMwYrAUKy6x4ORtTOHEO3i-f95Z8_o71TnKCSmyqDhHlFGFlA7-bQhlsrEjbuo0mp0Mbx-CZki3_r1xRcAOiIwwthRQ5RqgLIY1H7v_Dvnw_VDyZ9yLTjF-LTeop7tMsgljUhIBu_rS4WfYqzG_-6-CUU3flRtGNU4bs8S7ns';

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; label: string; rateFromNgn: number }
> = {
  NGN: { symbol: '₦', label: 'NGN ₦', rateFromNgn: 1 },
  USD: { symbol: '$', label: 'USD $', rateFromNgn: 1 / 1550 },
  GBP: { symbol: '£', label: 'GBP £', rateFromNgn: 1 / 1960 },
  EUR: { symbol: '€', label: 'EUR €', rateFromNgn: 1 / 1680 },
};

export function formatPrice(
  amountNgn: number,
  currency: CurrencyCode,
  includeCode = false
): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = amountNgn * cfg.rateFromNgn;
  const formatted = converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return includeCode ? `${cfg.symbol}${formatted} ${currency}` : `${cfg.symbol}${formatted}`;
}

export const CATEGORIES: { id: ProductCategory; label: string; mobileLabel: string }[] = [
  { id: 'all', label: 'All', mobileLabel: 'All' },
  { id: 'tailoring', label: 'Suits & Tailoring', mobileLabel: 'Suits' },
  { id: 'clothing', label: 'Clothing', mobileLabel: 'Clothing' },
  { id: 'footwear', label: 'Shoes', mobileLabel: 'Shoes' },
  { id: 'accessories', label: 'Bags & Horology', mobileLabel: 'Objects' },
  { id: 'lifestyle', label: 'Grooming & Cigars', mobileLabel: 'Grooming' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'obsidian-suit',
    title: 'Obsidian Wool Suit',
    shortTitle: 'Obsidian Suit',
    category: 'tailoring',
    categoryLabel: 'Suits & Tailoring',
    priceNgn: 720000,
    description:
      'Double-breasted virgin wool tailoring with sharp peak lapels, structured roped shoulders, and hand-turned horn buttons.',
    specifications:
      'Super 150s Italian virgin wool, full floating horsehair canvas, Bemberg cupro lining. Specialist dry clean only.',
    originNote: 'Ships from Lagos Atelier · Complimentary 14-day returns.',
    imageUrl: IMG_OBSIDIAN_SUIT,
    angles: [
      { label: 'Front angle', imageUrl: IMG_OBSIDIAN_SUIT },
      { label: 'Companion coat', imageUrl: IMG_CAMEL_COAT },
    ],
    colorways: [
      { name: 'Obsidian', swatchClass: 'bg-light-primary', swatchHex: '#1C1917', imageUrl: IMG_OBSIDIAN_SUIT },
      { name: 'Midnight Navy', swatchClass: 'bg-light-tertiary', swatchHex: '#3B4856', imageUrl: IMG_NAVY_BLAZER },
      { name: 'Warmstone', swatchClass: 'bg-light-surface-dim', swatchHex: '#E0D9D3', imageUrl: IMG_CAMEL_COAT },
    ],
    sizes: ['48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    isNew: true,
    isFeaturedMobile: true,
    collectionTag: 'Evening Tailoring',
    availability: 'Ready to ship',
  },
  {
    id: 'camel-coat',
    title: 'Warmstone Cashmere Overcoat',
    shortTitle: 'Warmstone Coat',
    category: 'tailoring',
    categoryLabel: 'Suits & Tailoring',
    priceNgn: 685000,
    description:
      'Full-length Italian double-faced cashmere overcoat with softly draped lapels and blind-stitched atelier seams.',
    specifications:
      'Double-faced 100% virgin cashmere, hand-finished horn buttons, cupro satin half-lining. Dry clean only.',
    originNote: 'Ships from Lagos Atelier · Complimentary 14-day returns.',
    imageUrl: IMG_CAMEL_COAT,
    angles: [
      { label: 'Front angle', imageUrl: IMG_CAMEL_COAT },
      { label: 'Back angle', imageUrl: IMG_CAMEL_COAT_BACK },
    ],
    colorways: [
      { name: 'Warmstone', swatchClass: 'bg-light-surface-dim', swatchHex: '#E0D9D3', imageUrl: IMG_CAMEL_COAT },
      { name: 'Obsidian', swatchClass: 'bg-light-primary', swatchHex: '#1C1917', imageUrl: IMG_OBSIDIAN_SUIT },
      { name: 'Midnight Navy', swatchClass: 'bg-light-tertiary', swatchHex: '#3B4856', imageUrl: IMG_NAVY_BLAZER },
    ],
    sizes: ['48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    isNew: true,
    isFeaturedMobile: true,
    collectionTag: 'Evening Tailoring',
    availability: 'Ready to ship',
  },
  {
    id: 'navy-blazer',
    title: 'Midnight Navy Blazer',
    shortTitle: 'Midnight Blazer',
    category: 'tailoring',
    categoryLabel: 'Suits & Tailoring',
    priceNgn: 459000,
    compareAtPriceNgn: 540000,
    description:
      'Structured hopsack wool blazer cut with subtle waist suppression for effortless drape from morning appointments to evening dining.',
    specifications:
      'Breathable 270gsm hopsack merino wool, unlined back butterfly construction, smoked mother-of-pearl buttons.',
    originNote: 'Ships from Lagos Atelier · Complimentary 14-day returns.',
    imageUrl: IMG_NAVY_BLAZER,
    angles: [
      { label: 'Front angle', imageUrl: IMG_NAVY_BLAZER },
      { label: 'Alternate cut', imageUrl: IMG_OBSIDIAN_SUIT },
    ],
    colorways: [
      { name: 'Midnight Navy', swatchClass: 'bg-light-tertiary', swatchHex: '#3B4856', imageUrl: IMG_NAVY_BLAZER },
      { name: 'Obsidian', swatchClass: 'bg-light-primary', swatchHex: '#1C1917', imageUrl: IMG_OBSIDIAN_SUIT },
    ],
    sizes: ['48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    isFeaturedMobile: true,
    collectionTag: 'Evening Tailoring',
    availability: 'Limited archival run',
  },
  {
    id: 'silk-shirt',
    title: 'Ivory Silk Shirt',
    shortTitle: 'Ivory Silk Shirt',
    category: 'clothing',
    categoryLabel: 'Clothing',
    priceNgn: 215000,
    description:
      'Lustrous silk-cotton poplin dress shirt with a sculpted spread collar, French placket, and thick Trochus shell buttons.',
    specifications:
      '65% mulberry silk, 35% long-staple Egyptian cotton. Hand wash cold or dry clean. Press gently inside out.',
    originNote: 'Ships from Lagos Atelier · Complimentary 14-day returns.',
    imageUrl: IMG_SILK_SHIRT,
    angles: [{ label: 'Front angle', imageUrl: IMG_SILK_SHIRT }],
    colorways: [
      { name: 'Ivory', swatchClass: 'bg-light-surface', swatchHex: '#FFF8F3', imageUrl: IMG_SILK_SHIRT },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    collectionTag: 'Atelier Essentials',
    availability: 'Ready to ship',
  },
  {
    id: 'pleated-trousers',
    title: 'Pleated Wool Trousers',
    shortTitle: 'Pleated Trousers',
    category: 'clothing',
    categoryLabel: 'Clothing',
    priceNgn: 265000,
    description:
      'High-waisted double-pleated charcoal flannel trousers finished with extended tab closures and side brass adjusters.',
    specifications:
      '100% brushed worsted flannel, 320gsm weight, curtain waistband with knee-length silk blend lining.',
    originNote: 'Ships from Lagos Atelier · Complimentary 14-day returns.',
    imageUrl: IMG_TROUSERS,
    angles: [{ label: 'Front angle', imageUrl: IMG_TROUSERS }],
    colorways: [
      { name: 'Charcoal', swatchClass: 'bg-light-primary-container', swatchHex: '#33302D', imageUrl: IMG_TROUSERS },
    ],
    sizes: ['46', '48', '50', '52', '54'],
    collectionTag: 'Atelier Essentials',
    availability: 'Ready to ship',
  },
  {
    id: 'leather-loafers',
    title: 'Calfskin Penny Loafers',
    shortTitle: 'Calfskin Loafers',
    category: 'footwear',
    categoryLabel: 'Shoes',
    priceNgn: 390000,
    description:
      'Goodyear-welted black box calfskin penny loafers hand-burnished in Italy with sleek closed-channel leather soles.',
    specifications:
      'Full-grain French box calf upper, vegetable-tanned oak bark outsole, cork footbed molding over time.',
    originNote: 'Ships from Lagos Atelier · Includes cedar shoe trees.',
    imageUrl: IMG_LOAFERS,
    angles: [{ label: 'Side angle', imageUrl: IMG_LOAFERS }],
    colorways: [
      { name: 'Noir Calf', swatchClass: 'bg-light-primary', swatchHex: '#1C1917', imageUrl: IMG_LOAFERS },
    ],
    sizes: ['41', '42', '43', '44', '45'],
    isNew: true,
    isFeaturedMobile: true,
    collectionTag: 'Atelier Essentials',
    availability: 'Ready to ship',
  },
  {
    id: 'weekender-bag',
    title: 'Calfskin Weekender',
    shortTitle: 'Weekender Bag',
    category: 'accessories',
    categoryLabel: 'Bags & Horology',
    priceNgn: 890000,
    description:
      'Architectural full-grain Italian calfskin duffle with brushed gold hardware, rolled top handles, and suede interior lining.',
    specifications:
      'Dimensions 52 × 28 × 24 cm. Detachable shoulder strap, solid brass YKK Excella zipper, protective feet.',
    originNote: 'Ships from Lagos Atelier · Individually numbered dust bag.',
    imageUrl: IMG_WEEKENDER,
    angles: [{ label: 'Front angle', imageUrl: IMG_WEEKENDER }],
    colorways: [
      { name: 'Espresso', swatchClass: 'bg-light-primary-container', swatchHex: '#33302D', imageUrl: IMG_WEEKENDER },
    ],
    sizes: ['One Size'],
    collectionTag: 'Objects & Ritual',
    availability: 'Ready to ship',
  },
  {
    id: 'chronograph-watch',
    title: 'Atelier Dress Watch',
    shortTitle: 'Dress Watch',
    category: 'accessories',
    categoryLabel: 'Bags & Horology',
    priceNgn: 1250000,
    description:
      'Swiss automatic dress timepiece housed in brushed 316L steel with champagne baton indices and satin-finished gold hands.',
    specifications:
      '39mm case diameter, 42-hour power reserve, domed anti-reflective sapphire crystal, hand-stitched alligator-grain strap.',
    originNote: 'Insured courier from Lagos Atelier · 5-year movement warranty.',
    imageUrl: IMG_WATCH,
    angles: [{ label: 'Dial view', imageUrl: IMG_WATCH }],
    colorways: [
      { name: 'Brushed Steel', swatchClass: 'bg-showroom-mist', swatchHex: '#8C9CB2', imageUrl: IMG_WATCH },
    ],
    sizes: ['39mm'],
    isNew: true,
    collectionTag: 'Objects & Ritual',
    availability: 'By allocation',
  },
  {
    id: 'sunglasses',
    title: 'Tortoise Eyewear',
    shortTitle: 'Tortoise Eyewear',
    category: 'accessories',
    categoryLabel: 'Bags & Horology',
    priceNgn: 284100,
    description:
      'Hand-carved Japanese cellulose acetate frames accented with a brushed gold titanium bridge and mineral glass lenses.',
    specifications:
      '50-21-145mm fit, 100% UVA/UVB polarized tint, five-barrel riveted hinges. Includes structured calfskin case.',
    originNote: 'Ships from Lagos Atelier · Complimentary optical adjustment.',
    imageUrl: IMG_SUNGLASSES,
    angles: [{ label: 'Front angle', imageUrl: IMG_SUNGLASSES }],
    colorways: [
      { name: 'Havana Tortoise', swatchClass: 'bg-light-secondary', swatchHex: '#7C5800', imageUrl: IMG_SUNGLASSES },
    ],
    sizes: ['Standard'],
    collectionTag: 'Objects & Ritual',
    availability: 'Ready to ship',
  },
  {
    id: 'oud-fragrance',
    title: 'Oud & Cedar Extrait',
    shortTitle: 'Oud Extrait',
    category: 'lifestyle',
    categoryLabel: 'Grooming & Cigars',
    priceNgn: 195000,
    description:
      'Smoky aged Assam oud folded with dry Atlas cedarwood, crushed cardamom, and warm golden ambergris at 32% oil concentration.',
    specifications:
      '100ml heavy crystal flacon with weighted magnetic brass cap. Macerated for 12 weeks in small numbered batches.',
    originNote: 'Ships from Lagos Atelier · Ground express delivery.',
    imageUrl: IMG_OUD,
    angles: [{ label: 'Bottle view', imageUrl: IMG_OUD }],
    colorways: [
      { name: '100ml Extrait', swatchClass: 'bg-gold-accent', swatchHex: '#C99A3B', imageUrl: IMG_OUD },
    ],
    sizes: ['50ml', '100ml'],
    isNew: true,
    isFeaturedMobile: true,
    collectionTag: 'Objects & Ritual',
    availability: 'Ready to ship',
  },
  {
    id: 'cigar-case',
    title: 'Cognac Cigar Case',
    shortTitle: 'Cigar Case',
    category: 'lifestyle',
    categoryLabel: 'Grooming & Cigars',
    priceNgn: 145000,
    description:
      'Three-finger cognac vegetable-tanned leather travel case lined with aromatic Spanish cedar and paired with a double-blade cutter.',
    specifications:
      'Fits up to 54 ring gauge vitolas. Hand-waxed saddle stitching with telescoping airtight seal.',
    originNote: 'Ships from Lagos Atelier · Presentation gift box included.',
    imageUrl: IMG_CIGAR_CASE,
    angles: [{ label: 'Front angle', imageUrl: IMG_CIGAR_CASE }],
    colorways: [
      { name: 'Cognac', swatchClass: 'bg-light-secondary', swatchHex: '#7C5800', imageUrl: IMG_CIGAR_CASE },
    ],
    sizes: ['3-Finger'],
    isFeaturedMobile: true,
    collectionTag: 'Objects & Ritual',
    availability: 'Ready to ship',
  },
];

export const INITIAL_BAG_SEED = {
  productId: 'camel-coat',
  size: '50 (L)',
  color: 'Warmstone',
};

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(productId: string, count = 4): Product[] {
  const current = getProductById(productId);
  const others = PRODUCTS.filter((p) => p.id !== productId);
  if (!current) return others.slice(0, count);

  const prioritized = [...others].sort((a, b) => {
    const aSameCollection = a.collectionTag === current.collectionTag ? 0 : 1;
    const bSameCollection = b.collectionTag === current.collectionTag ? 0 : 1;
    if (aSameCollection !== bSameCollection) return aSameCollection - bSameCollection;
    const aDiffCat = a.category !== current.category ? 0 : 1;
    const bDiffCat = b.category !== current.category ? 0 : 1;
    return aDiffCat - bDiffCat;
  });

  return prioritized.slice(0, count);
}
