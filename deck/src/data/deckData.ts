export type TeardownCategory = 'Gaming' | 'Luxury' | 'Marketplaces';

export interface TeardownItem {
  id: string;
  product: string;
  category: TeardownCategory;
  mechanic: string;
  returnLoop: string;
  monetization: string;
  takeawayForCC: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface OpportunityIdea {
  rank: number;
  title: string;
  metric: 'Engagement' | 'Retention' | 'Discovery' | 'Conversion';
  impact: 'High' | 'Medium';
  effort: 'Low' | 'Medium' | 'High';
  summary: string;
  isHero?: boolean;
}

export interface CaseStudyScreen {
  id: string;
  step: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
  metricImpact: string;
}

export const RUBRIC_ITEMS = [
  { weight: '40%', label: 'Prototype', detail: 'Working React + FastAPI + Gemini app.' },
  { weight: '25%', label: 'Originality', detail: 'Lock & Remix loop, not a quiz.' },
  { weight: '20%', label: 'Fit', detail: 'Built inside Culture Circle UI.' },
  { weight: '15%', label: 'Thinking', detail: '6-app teardown & opportunity map.' },
];

export const INSTANT_REJECTS_AVOIDED = [
  { name: 'Spot the Fake', whyAvoided: 'Auth is trust, not a game.' },
  { name: 'Predict the Price', whyAvoided: 'Guessing doesn’t sell outfits.' },
  { name: 'Outfit Battles', whyAvoided: 'Likes don’t drive cart value.' },
  { name: 'Squad Unlock', whyAvoided: 'Adds friction for buyers.' },
  { name: 'Mystery Box / Badges', whyAvoided: 'Surprise Box is already live.' },
];

export const TEARDOWN_ITEMS: TeardownItem[] = [
  {
    id: 'fortnite',
    product: 'Fortnite Item Shop',
    category: 'Gaming',
    mechanic: 'Full 4-piece character bundles previewed together.',
    returnLoop: 'Daily reset to match items you already own.',
    monetization: 'Bundle upsells beat single-item sales.',
    takeawayForCC: 'Sell 4-piece outfits, not just 1 item.',
    sourceLabel: 'fortnite.com/item-shop',
    sourceUrl: 'https://www.fortnite.com/item-shop',
  },
  {
    id: 'valorant',
    product: 'Valorant Night Market',
    category: 'Gaming',
    mechanic: '6 personalized picks tailored to your gaps.',
    returnLoop: 'Curated drops bring players back to check.',
    monetization: 'High conversion without site-wide discounts.',
    takeawayForCC: 'Show 3 tailored looks from 1 quick brief.',
    sourceLabel: 'playvalorant.com',
    sourceUrl: 'https://playvalorant.com/',
  },
  {
    id: 'ssense',
    product: 'SSENSE Editorial',
    category: 'Luxury',
    mechanic: 'Every lookbook photo links to all worn pieces.',
    returnLoop: 'Users browse look-to-look for style ideas.',
    monetization: 'Higher cart value across categories.',
    takeawayForCC: 'Lead with a clean "Shop By Look" grid.',
    sourceLabel: 'ssense.com',
    sourceUrl: 'https://www.ssense.com/',
  },
  {
    id: 'snkrs',
    product: 'Nike SNKRS',
    category: 'Luxury',
    mechanic: 'Full-bleed visuals with instant size checkout.',
    returnLoop: 'Drop calendar builds a daily habit.',
    monetization: 'High trust drives full-price sell-through.',
    takeawayForCC: 'Keep authenticity badges clear on every PDP.',
    sourceLabel: 'nike.com/launch',
    sourceUrl: 'https://www.nike.com/launch',
  },
  {
    id: 'stockx',
    product: 'StockX',
    category: 'Marketplaces',
    mechanic: 'Per-size pricing and clear delivery speed.',
    returnLoop: 'Price clarity brings repeat buyers.',
    monetization: 'Priority shipping & marketplace fees.',
    takeawayForCC: 'Keep Standard vs. Priority options on PDP.',
    sourceLabel: 'stockx.com',
    sourceUrl: 'https://stockx.com/',
  },
  {
    id: 'depop',
    product: 'Depop / Pinterest',
    category: 'Marketplaces',
    mechanic: 'Search by vibe ("Tokyo dark") + save boards.',
    returnLoop: 'Save fits now, buy before events.',
    monetization: 'Visual moodboards turn into full carts.',
    takeawayForCC: 'Add visual Inspo + Saved Looks across tabs.',
    sourceLabel: 'depop.com',
    sourceUrl: 'https://www.depop.com/',
  },
];

export const OPPORTUNITY_IDEAS: OpportunityIdea[] = [
  {
    rank: 1,
    title: 'CultureFit (FIT LAB)',
    metric: 'Conversion',
    impact: 'High',
    effort: 'Medium',
    summary: 'Pick a look or type a vibe, lock what you like, remix the rest, and buy the fit.',
    isHero: true,
  },
  {
    rank: 2,
    title: 'Occasion Feeds',
    metric: 'Discovery',
    impact: 'High',
    effort: 'Low',
    summary: 'Browse by Concert, College, or Date Night instead of plain category lists.',
  },
  {
    rank: 3,
    title: 'Saved Looks Locker',
    metric: 'Retention',
    impact: 'Medium',
    effort: 'Low',
    summary: 'Bookmark 4-piece outfits and return later to swap shoes or sizes.',
  },
  {
    rank: 4,
    title: 'Visual Inspo Match',
    metric: 'Engagement',
    impact: 'High',
    effort: 'Medium',
    summary: 'Pick a reference aesthetic instead of guessing fashion keywords.',
  },
  {
    rank: 5,
    title: 'Outfit Budget Slider',
    metric: 'Conversion',
    impact: 'Medium',
    effort: 'Low',
    summary: 'Set a total outfit budget upfront with clear per-piece pricing.',
  },
  {
    rank: 6,
    title: 'Xpress 48h Fit Tag',
    metric: 'Conversion',
    impact: 'Medium',
    effort: 'Medium',
    summary: 'Spot fast-delivery pieces inside any look for last-minute plans.',
  },
];

export const CASE_STUDY_SCREENS: CaseStudyScreen[] = [
  {
    id: 'screen-entry',
    step: '01 · DISCOVERY',
    title: 'Shop By Look — Simple Start, Zero Forms',
    image: '/screenshots/01-shop-by-look.png',
    summary: 'Browse full outfits right away or type a plain request like "Beige shirt with black jeans and Jordans".',
    highlights: [
      'Full 2:3 outfit photos',
      'Men / Women + Occasion tabs',
      '1-line AI prompt + Budget slider',
    ],
    metricImpact: 'Under 10s to first full outfit',
  },
  {
    id: 'screen-studio',
    step: '02 · REMIX LOOP',
    title: 'Remix Studio — Lock & Swap Pieces',
    image: '/screenshots/02-remix-studio.png',
    summary: 'Like the jacket but not the shoes? Lock the jacket and remix the rest in one tap.',
    highlights: [
      'Lock / Unlock any slot',
      'AI Nudges (Darker, Cheaper, Minimal)',
      'Click any item to open PDP in new tab',
    ],
    metricImpact: 'Turns 1-item visits into 3–4 item carts',
  },
  {
    id: 'screen-pdp',
    step: '03 · TRUST & BUY',
    title: 'Culture Circle PDP — Full Trust Signals',
    image: '/screenshots/03-pdp.png',
    summary: 'Every piece opens in a real Culture Circle PDP tab with authenticity proof and delivery choices.',
    highlights: [
      'Authenticity Certificate & Concierge',
      'Per-size prices + Standard / Priority',
      'Single "Add Single Item" CTA',
    ],
    metricImpact: '100% Culture Circle PDP parity',
  },
  {
    id: 'screen-women',
    step: '04 · SAVE & RETURN',
    title: 'Women’s Looks & Saved Fits',
    image: '/screenshots/04-saved-look.png',
    summary: 'Same clean styling across Men and Women, with Saved Looks synced across browser tabs.',
    highlights: [
      'Curated Women’s streetwear catalog',
      'Save Look toggles to Saved Look',
      'Powered by Gemini AI + fast fallback',
    ],
    metricImpact: 'Built-in return loop for events',
  },
];

export const TECH_STACK_SUMMARY = [
  { layer: 'Frontend', tech: 'React 19 + TypeScript + Tailwind CSS' },
  { layer: 'AI Backend', tech: 'Python FastAPI + Gemini 4 Hydrogen' },
  { layer: 'Reliability', tech: '10s timeout + smart local fallback' },
  { layer: 'State', tech: 'Cross-tab Saved Looks & Bag sync' },
];
