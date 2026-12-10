import type {
  CatalogData,
  CatalogSlotKey,
  EditorialLook,
  Gender,
  GeneratedLook,
  PinterestPreset,
  Product,
} from '../types';

export const formatINR = (num: number): string =>
  '₹' + Number(num || 0).toLocaleString('en-IN');

export const fallbackImg = (label?: string): string =>
  `https://placehold.co/600x750/F5F5F5/111111?text=${encodeURIComponent(
    label || 'Culture Circle'
  )}`;

export const findProduct = (
  catalog: CatalogData,
  gender: Gender,
  slot: CatalogSlotKey,
  id: string
): Product => {
  const list = catalog[gender]?.[slot] || [];
  return list.find((p) => p.id === id) || list[0];
};

export const getLookTotal = (look: GeneratedLook | null): number => {
  if (!look) return 0;
  return Object.values(look.pieces).reduce(
    (sum, p) => sum + (p?.price || 0),
    0
  );
};

// Local fallback copy so the UI still renders immediately if backend is offline
export const FALLBACK_CATALOG: CatalogData = {
  men: {
    tops: [
      {
        id: 'm-top-1',
        brand: 'Stüssy',
        name: '8-Ball Boxy Heavy Tee — Jet Black',
        price: 4499,
        mrp: 5999,
        emi: 500,
        xpress: true,
        style: ['Streetwear', 'Concert', 'Casual'],
        color: 'Black',
        sizes: ['S', 'M', 'L', 'XL'],
        image:
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
        desc: 'Heavyweight 280gsm cotton jersey with boxy drop-shoulder silhouette and signature pigment wash.',
      },
      {
        id: 'm-top-2',
        brand: 'Carhartt WIP',
        name: 'Detroit Canvas Work Jacket — Washed Black',
        price: 12499,
        mrp: 15999,
        emi: 1389,
        xpress: true,
        style: ['Streetwear', 'Concert', 'Date Night'],
        color: 'Black',
        sizes: ['S', 'M', 'L', 'XL'],
        image:
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
        desc: 'Iconic 12oz Dearborn organic cotton canvas with blanket-lined interior and contrast corduroy collar.',
      },
      {
        id: 'm-top-3',
        brand: 'Fear of God Essentials',
        name: 'Relaxed Fleece Hoodie — Heather Oatmeal',
        price: 8999,
        mrp: 11499,
        emi: 1000,
        xpress: true,
        style: ['Minimal', 'College', 'Casual'],
        color: 'Cream',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        image:
          'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
        desc: 'Signature core fleece in relaxed oversized proportions with tonal flocked chest branding.',
      },
      {
        id: 'm-top-4',
        brand: 'Ami Paris',
        name: 'Ami de Coeur Overshirt — Slate Navy',
        price: 11299,
        mrp: 14500,
        emi: 1255,
        xpress: false,
        style: ['Minimal', 'Date Night'],
        color: 'Navy',
        sizes: ['S', 'M', 'L'],
        image:
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
        desc: 'Tailored cotton twill overshirt with subtle tonal chest embroidery. Effortless day-to-night layering.',
      },
    ],
    bottoms: [
      {
        id: 'm-bot-1',
        brand: 'Jaded London',
        name: 'Colossus Washed Baggy Denim — Charcoal',
        price: 6899,
        mrp: 8499,
        emi: 766,
        xpress: true,
        style: ['Streetwear', 'Concert', 'College'],
        color: 'Charcoal',
        sizes: ['28', '30', '32', '34'],
        image:
          'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80',
        desc: 'Ultra-wide leg heavy washed denim engineered to stack cleanly over chunky silhouettes.',
      },
      {
        id: 'm-bot-2',
        brand: 'Stone Island',
        name: 'Ripstop Utility Cargo Trousers — Graphite',
        price: 14999,
        mrp: 18500,
        emi: 1666,
        xpress: true,
        style: ['Streetwear', 'Concert'],
        color: 'Black',
        sizes: ['28', '30', '32', '34'],
        image:
          'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80',
        desc: 'Garment-dyed cotton ripstop cargo trousers featuring articulated knees and removable compass badge.',
      },
      {
        id: 'm-bot-3',
        brand: 'Weekday',
        name: 'Astro Loose Baggy Jeans — Ice Blue',
        price: 4999,
        mrp: 6200,
        emi: 555,
        xpress: true,
        style: ['College', 'Casual', 'Minimal'],
        color: 'Blue',
        sizes: ['28', '30', '32', '34'],
        image:
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80',
        desc: 'Relaxed vintage-wash denim cut with a generous straight leg for effortless everyday proportion.',
      },
    ],
    shoes: [
      {
        id: 'm-sho-1',
        brand: 'Nike',
        name: 'Air Jordan 1 Retro High OG — Lost & Found',
        price: 28999,
        mrp: 34999,
        emi: 3222,
        xpress: true,
        style: ['Streetwear', 'Concert', 'Date Night'],
        color: 'Red/Black',
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        image:
          'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80',
        desc: 'Authenticated Chicago heritage silhouette with vintage cracked leather collar and aged muslin midsole.',
      },
      {
        id: 'm-sho-2',
        brand: 'New Balance',
        name: '550 Heritage Court — Sea Salt / Grey',
        price: 9499,
        mrp: 11999,
        emi: 1055,
        xpress: true,
        style: ['Minimal', 'College', 'Casual'],
        color: 'White',
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        image:
          'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80',
        desc: 'Low-top 1989 basketball silhouette in crisp full-grain leather with tonal suede overlays.',
      },
      {
        id: 'm-sho-3',
        brand: 'Adidas',
        name: 'Samba OG — Core Black / Gum',
        price: 8499,
        mrp: 10999,
        emi: 944,
        xpress: true,
        style: ['Minimal', 'Date Night', 'College'],
        color: 'Black',
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
        image:
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
        desc: 'Timeless terrace icon crafted in supple black leather with suede T-toe and natural gum sole.',
      },
    ],
    accessories: [
      {
        id: 'm-acc-1',
        brand: 'New Era',
        name: '9TWENTY Washed Cotton Cap — Charcoal',
        price: 2499,
        mrp: 2999,
        emi: 277,
        xpress: true,
        style: ['Streetwear', 'College', 'Casual'],
        color: 'Charcoal',
        sizes: ['One Size'],
        image:
          'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80',
        desc: 'Unstructured low-profile dad cap in sun-faded cotton twill with curved visor.',
      },
      {
        id: 'm-acc-2',
        brand: 'Casio G-Shock',
        name: 'GA-2100 CasiOak Stealth — Matte Black',
        price: 8995,
        mrp: 9995,
        emi: 999,
        xpress: true,
        style: ['Streetwear', 'Concert', 'Minimal'],
        color: 'Black',
        sizes: ['One Size'],
        image:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
        desc: 'Octagonal Carbon Core Guard silhouette in full blackout resin. Water resistant to 200m.',
      },
      {
        id: 'm-acc-3',
        brand: 'Porter-Yoshida',
        name: 'Tanker Ripstop Crossbody — Obsidian',
        price: 7499,
        mrp: 9500,
        emi: 833,
        xpress: false,
        style: ['Concert', 'Streetwear', 'Minimal'],
        color: 'Black',
        sizes: ['One Size'],
        image:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
        desc: 'Japanese flight-nylon crossbody with signature orange interior lining and matte hardware.',
      },
    ],
  },
  women: {
    tops: [
      {
        id: 'w-top-1',
        brand: 'Fear of God Essentials',
        name: 'Cropped Relaxed Knit — Cream',
        price: 7999,
        mrp: 9999,
        emi: 888,
        xpress: true,
        style: ['Minimal', 'College', 'Date Night'],
        color: 'Cream',
        sizes: ['XS', 'S', 'M', 'L'],
        image:
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
        desc: 'Soft heavyweight cotton-blend pullover with architectural cropped hem and ribbed cuffs.',
      },
      {
        id: 'w-top-2',
        brand: 'Represent',
        name: 'Boxy Zip Track Jacket — Espresso',
        price: 10999,
        mrp: 13499,
        emi: 1222,
        xpress: true,
        style: ['Streetwear', 'Concert', 'Casual'],
        color: 'Brown',
        sizes: ['XS', 'S', 'M', 'L'],
        image:
          'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
        desc: 'Structured cropped track jacket in deep espresso nylon with dual-way metal zip.',
      },
      {
        id: 'w-top-3',
        brand: 'Stüssy Women',
        name: 'Oversized Graphic Tee — Washed Onyx',
        price: 4299,
        mrp: 5499,
        emi: 477,
        xpress: true,
        style: ['Streetwear', 'College', 'Concert'],
        color: 'Black',
        sizes: ['XS', 'S', 'M', 'L'],
        image:
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80',
        desc: 'Relaxed pigment-dyed jersey tee designed for effortless tucking or oversized layering.',
      },
    ],
    bottoms: [
      {
        id: 'w-bot-1',
        brand: 'Jaded London',
        name: 'Low-Rise Parachute Cargos — Slate',
        price: 6499,
        mrp: 7999,
        emi: 722,
        xpress: true,
        style: ['Streetwear', 'Concert', 'College'],
        color: 'Grey',
        sizes: ['24', '26', '28', '30'],
        image:
          'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
        desc: 'Lightweight technical nylon parachute trousers with adjustable toggle hems.',
      },
      {
        id: 'w-bot-2',
        brand: 'Weekday',
        name: 'Rowe Wide-Leg Denim — Vintage Blue',
        price: 5299,
        mrp: 6500,
        emi: 588,
        xpress: true,
        style: ['Minimal', 'College', 'Casual'],
        color: 'Blue',
        sizes: ['24', '26', '28', '30'],
        image:
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80',
        desc: 'High-waisted rigid organic cotton denim with full-length puddled drape.',
      },
    ],
    shoes: [
      {
        id: 'w-sho-1',
        brand: 'Adidas',
        name: 'Wmns Handball Spezial — Lucid Pink Gum',
        price: 6749,
        mrp: 9999,
        emi: 750,
        xpress: true,
        style: ['Streetwear', 'Date Night', 'College'],
        color: 'Pink',
        sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7'],
        image:
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
        desc: 'Authenticated suede terrace sneaker in statement Lucid Pink with classic gum sole.',
      },
      {
        id: 'w-sho-2',
        brand: 'On Running',
        name: 'Cloudtilt — Black Ivory',
        price: 16992,
        mrp: 19999,
        emi: 1888,
        xpress: true,
        style: ['Minimal', 'Casual', 'College'],
        color: 'White/Black',
        sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7'],
        image:
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=600&q=80',
        desc: 'Precision-engineered CloudTec Phase midsole built for all-day weightless city movement.',
      },
    ],
    accessories: [
      {
        id: 'w-acc-1',
        brand: 'Jacquemus',
        name: 'Le Bambino Long Shoulder Bag — Black',
        price: 54999,
        mrp: 62000,
        emi: 6111,
        xpress: true,
        style: ['Date Night', 'Minimal', 'Concert'],
        color: 'Black',
        sizes: ['One Size'],
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
        desc: 'Smooth Italian calfskin structured flap bag with gold-tone Jacquemus hardware.',
      },
      {
        id: 'w-acc-2',
        brand: 'Rhode',
        name: 'Peptide Lip Tint & Mini Pouch Set',
        price: 3250,
        mrp: 3999,
        emi: 361,
        xpress: true,
        style: ['College', 'Casual', 'Date Night'],
        color: 'Rose',
        sizes: ['One Size'],
        image:
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80',
        desc: 'Restorative sheer tint in Salty Tan — verified authentic direct import.',
      },
    ],
  },
};

export const FALLBACK_EDITORIAL_LOOKS: EditorialLook[] = [
  {
    id: 'look-1',
    gender: 'men',
    title: 'CONCERT READY 01',
    subtitle: 'Dark Streetwear · Oversized',
    occasion: 'Concert',
    cover:
      'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?auto=format&w=700&q=80',
    pieces: { top: 'm-top-2', bottom: 'm-bot-2', shoe: 'm-sho-1', accessory: 'm-acc-2' },
  },
  {
    id: 'look-2',
    gender: 'men',
    title: 'COLLEGE DAY 02',
    subtitle: 'Relaxed Neutral · Everyday',
    occasion: 'College',
    cover:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&w=700&q=80',
    pieces: { top: 'm-top-3', bottom: 'm-bot-3', shoe: 'm-sho-2', accessory: 'm-acc-1' },
  },
  {
    id: 'look-3',
    gender: 'men',
    title: 'AFTER HOURS 03',
    subtitle: 'Clean Monochrome · Date Night',
    occasion: 'Date Night',
    cover:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&w=700&q=80',
    pieces: { top: 'm-top-4', bottom: 'm-bot-1', shoe: 'm-sho-3', accessory: 'm-acc-3' },
  },
  {
    id: 'look-4',
    gender: 'men',
    title: 'CASUAL OUTING 04',
    subtitle: 'Boxy Tee · Stacked Denim',
    occasion: 'Casual',
    cover:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&w=700&q=80',
    pieces: { top: 'm-top-1', bottom: 'm-bot-1', shoe: 'm-sho-2', accessory: 'm-acc-1' },
  },
  {
    id: 'look-5',
    gender: 'women',
    title: 'CITY MINIMAL 01',
    subtitle: 'Soft Cream · Cloudtilt',
    occasion: 'College',
    cover:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&w=700&q=80',
    pieces: { top: 'w-top-1', bottom: 'w-bot-2', shoe: 'w-sho-2', accessory: 'w-acc-2' },
  },
  {
    id: 'look-6',
    gender: 'women',
    title: 'DATE NIGHT 02',
    subtitle: 'Statement Pink · Jacquemus',
    occasion: 'Date Night',
    cover:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&w=700&q=80',
    pieces: { top: 'w-top-2', bottom: 'w-bot-1', shoe: 'w-sho-1', accessory: 'w-acc-1' },
  },
  {
    id: 'look-7',
    gender: 'women',
    title: 'CONCERT READY 03',
    subtitle: 'Washed Onyx · Parachute Fit',
    occasion: 'Concert',
    cover:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&w=700&q=80',
    pieces: { top: 'w-top-3', bottom: 'w-bot-1', shoe: 'w-sho-1', accessory: 'w-acc-1' },
  },
  {
    id: 'look-8',
    gender: 'women',
    title: 'OFF-DUTY EDIT 04',
    subtitle: 'Relaxed Denim · Daily Luxe',
    occasion: 'Casual',
    cover:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&w=700&q=80',
    pieces: { top: 'w-top-1', bottom: 'w-bot-2', shoe: 'w-sho-2', accessory: 'w-acc-2' },
  },
];

export const FALLBACK_PINTEREST_PRESETS: PinterestPreset[] = [
  {
    id: 'pin-1',
    label: 'Tokyo Dark Oversized',
    tags: ['Oversized', 'Charcoal', 'Heavyweight'],
    image:
      'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?auto=format&w=400&q=80',
    prompt: 'Dark oversized Tokyo streetwear fit with utility pants',
  },
  {
    id: 'pin-2',
    label: 'Clean Neutral Campus',
    tags: ['Minimal', 'Cream & Blue', 'Court Sneakers'],
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=400&q=80',
    prompt: 'Clean neutral college fit with relaxed hoodie and white sneakers',
  },
];
