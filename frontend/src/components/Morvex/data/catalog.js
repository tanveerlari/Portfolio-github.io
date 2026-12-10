import mx01 from '../assets/products/mx-01.jpg';
import mx02 from '../assets/products/mx-02.jpg';
import mx03 from '../assets/products/mx-03.jpg';
import mx04 from '../assets/products/mx-04.jpg';
import mx05 from '../assets/products/mx-05.jpg';
import mx07 from '../assets/products/mx-07.jpg';
import mx08 from '../assets/products/mx-08.jpg';
import mx09 from '../assets/products/mx-09.jpg';
import mx10 from '../assets/products/mx-10.jpg';
import mx11 from '../assets/products/mx-11.jpg';
import mx12 from '../assets/products/mx-12.jpg';
import mx13 from '../assets/products/mx-13.jpg';
import mx14 from '../assets/products/mx-14.jpg';
import mx15 from '../assets/products/mx-15.jpg';
import mx16 from '../assets/products/mx-16.jpg';
import mx17 from '../assets/products/mx-17.jpg';

export const NAV_LINKS = ['New In', 'Men', 'Women', 'Collections', 'Sale'];

export const FILTER_TABS = [
  'New In',
  'Men',
  'Women',
  'Accessories',
  'Collections',
  'Sale',
];

export const COLLECTION_META = {
  All: {
    kicker: 'The Complete Edit',
    title: 'All Pieces',
    blurb:
      'Explore the full MORVEX wardrobe — elevated essentials, refined tailoring and quiet luxury, made to last beyond the season.',
  },
  'New In': {
    kicker: 'Just Landed',
    title: 'New In',
    blurb:
      'Fresh styles, just in. Discover the latest pieces designed for a modern wardrobe.',
  },
  Men: {
    kicker: 'Menswear',
    title: "Men's Collection",
    blurb:
      'Structured tailoring and everyday essentials in Italian wool, merino and cotton — engineered for refined modern living.',
  },
  Women: {
    kicker: 'Womenswear',
    title: "Women's Collection",
    blurb:
      'Sculptural silhouettes, brushed cashmere and fluid tailoring — quiet, confident pieces made to layer and live in.',
  },
  Accessories: {
    kicker: 'Finishing Touches',
    title: 'Accessories',
    blurb:
      'Full-grain leather and brushed gold hardware — the considered details that complete every MORVEX look.',
  },
  Collections: {
    kicker: 'The Seasonal Edit',
    title: 'New Season Collection',
    blurb:
      'Refined pieces for the modern wardrobe — warm, quiet tones and architectural cuts for the season ahead.',
  },
  Sale: {
    kicker: 'Final Sale',
    title: 'Archive Sale',
    blurb:
      'A curated selection of archive pieces at their final price. Once they are gone, they are gone.',
  },
};

/**
 * Every product carries its own photography plus live-feeling stock data.
 * `stock` is the total remaining quantity, `soldOutSizes` marks individual
 * size chips that are no longer available.
 */
const PRODUCTS = [
  // ---------------- MEN ----------------
  {
    id: 'mx-01',
    name: 'Obsidian Double-Breasted Wool Overcoat',
    category: 'Men',
    tag: 'New In',
    price: 420,
    color: 'Midnight Black',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: ['XL'],
    stock: 12,
    image: mx01,
    description:
      'Tailored from Italian virgin wool with structured shoulders, sharp peak lapels, and a full satin lining.',
    specs: {
      fit: 'Tailored fit — take your usual size',
      material: 'Italian virgin wool, cupro satin lining',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-04',
    name: 'Merino Fine-Knit Turtleneck',
    category: 'Men',
    tag: 'Sale',
    price: 145,
    originalPrice: 185,
    color: 'Pitch Black',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: [],
    stock: 0,
    image: mx04,
    description:
      'Ultra-fine extra-long staple merino wool knitted for breathable warmth under tailored outerwear.',
    specs: {
      fit: 'Slim fit — size up for a relaxed look',
      material: '100% extra-long staple merino wool',
      care: 'Hand wash cold, dry flat',
    },
  },
  {
    id: 'mx-07',
    name: 'Structured Single-Breasted Blazer',
    category: 'Men',
    tag: 'Collections',
    price: 310,
    color: 'Charcoal',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: ['S'],
    stock: 9,
    image: mx07,
    description:
      'A sharp, lightly padded shoulder and clean welt pockets give this wool blazer an architectural modern line.',
    specs: {
      fit: 'Tailored fit',
      material: 'Wool-blend flannel with half lining',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-08',
    name: 'Sand Cotton Utility Overshirt',
    category: 'Men',
    tag: 'New In',
    price: 180,
    color: 'Warm Sand',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: [],
    stock: 14,
    image: mx08,
    description:
      'A relaxed layering piece in brushed cotton twill with matte horn buttons and a boxy, modern cut.',
    specs: {
      fit: 'Relaxed fit',
      material: 'Brushed cotton twill',
      care: 'Machine wash cold',
    },
  },
  {
    id: 'mx-09',
    name: 'Pleated Wool Tailored Trouser',
    category: 'Men',
    tag: 'Collections',
    price: 165,
    color: 'Dark Espresso',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: ['S'],
    stock: 3,
    image: mx09,
    description:
      'Single-pleat trousers with a clean taper and a fluid drape, finished with a hidden hook closure.',
    specs: {
      fit: 'Regular fit with tapered leg',
      material: 'Italian wool blend',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-16',
    name: 'Cashmere Crew Sweater',
    category: 'Men',
    tag: 'Collections',
    price: 195,
    color: 'Oat',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: ['XL'],
    stock: 7,
    image: mx16,
    description:
      'Two-ply cashmere knitted to a clean crew neckline — soft, lightweight and quietly luxurious.',
    specs: {
      fit: 'Regular fit',
      material: '100% grade-A cashmere',
      care: 'Hand wash cold, dry flat',
    },
  },

  // ---------------- WOMEN ----------------
  {
    id: 'mx-02',
    name: 'Ivory Atelier Belted Cashmere Coat',
    category: 'Women',
    tag: 'New In',
    price: 460,
    color: 'Warm Ivory',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['XS'],
    stock: 6,
    image: mx02,
    description:
      'Sculpted wide-collar silhouette crafted in brushed wool-cashmere for effortless modern layering.',
    specs: {
      fit: 'Relaxed fit with removable belt',
      material: 'Brushed wool-cashmere blend',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-05',
    name: 'Seasonal Capsule Tailored Trench',
    category: 'Women',
    tag: 'Collections',
    price: 390,
    color: 'Champagne Stone',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['L'],
    stock: 2,
    image: mx05,
    description:
      'From our New Season Collection — fluid drape with minimalist horn buttons and clean architectural seams.',
    specs: {
      fit: 'Relaxed fit',
      material: 'Water-resistant cotton gabardine',
      care: 'Dry clean recommended',
    },
  },
  {
    id: 'mx-10',
    name: 'Silk Column Slip Dress',
    category: 'Women',
    tag: 'New In',
    price: 265,
    color: 'Pearl',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['XS'],
    stock: 11,
    image: mx10,
    description:
      'A bias-cut column in heavy silk with adjustable straps and a fluid, floor-skimming drape.',
    specs: {
      fit: 'Bias cut — true to size',
      material: '100% mulberry silk',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-11',
    name: 'Oversized Scarf Coat',
    category: 'Women',
    tag: 'Collections',
    price: 375,
    color: 'Bone',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['M'],
    stock: 5,
    image: mx11,
    description:
      'An enveloping wool coat with an integrated scarf collar and dropped shoulders for relaxed, sculptural volume.',
    specs: {
      fit: 'Oversized fit',
      material: 'Double-faced wool',
      care: 'Dry clean only',
    },
  },
  {
    id: 'mx-12',
    name: 'Ribbed Knit Midi Skirt',
    category: 'Women',
    tag: 'Sale',
    price: 135,
    originalPrice: 170,
    color: 'Oat',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['XS'],
    stock: 2,
    image: mx12,
    description:
      'A column midi in a fine rib knit with a gentle stretch and a clean, elasticated waist.',
    specs: {
      fit: 'True to size',
      material: 'Merino-viscose rib knit',
      care: 'Hand wash cold, dry flat',
    },
  },
  {
    id: 'mx-17',
    name: 'Tailored Wool Waistcoat',
    category: 'Women',
    tag: 'Collections',
    price: 210,
    color: 'Stone',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOutSizes: ['XS'],
    stock: 8,
    image: mx17,
    description:
      'A longline waistcoat with a deep V and welt pockets — worn alone or layered over knitwear.',
    specs: {
      fit: 'Tailored fit',
      material: 'Wool-blend suiting',
      care: 'Dry clean only',
    },
  },

  // ---------------- ACCESSORIES ----------------
  {
    id: 'mx-03',
    name: 'Atelier Structured Calfskin Top-Handle Bag',
    category: 'Accessories',
    tag: 'Collections',
    price: 340,
    color: 'Noir / Brushed Gold',
    sizes: ['One Size'],
    soldOutSizes: [],
    stock: 1,
    image: mx03,
    description:
      'Full-grain smooth calfskin leather with signature architectural gold clasp and suede-lined interior.',
    specs: {
      fit: 'One size — 24cm x 18cm x 11cm',
      material: 'Full-grain calfskin, suede lining',
      care: 'Store in dust bag, wipe clean',
    },
  },
  {
    id: 'mx-13',
    name: 'Brushed Gold Cuff Bracelet',
    category: 'Accessories',
    tag: 'New In',
    price: 95,
    color: 'Brushed Gold',
    sizes: ['One Size'],
    soldOutSizes: [],
    stock: 16,
    image: mx13,
    description:
      'A sculptural open cuff in brushed gold-plated brass — weighted and softly rounded for everyday wear.',
    specs: {
      fit: 'One size — adjustable open cuff',
      material: '18k gold-plated brass',
      care: 'Avoid water and perfume',
    },
  },
  {
    id: 'mx-14',
    name: 'Leather Belt with Architectural Buckle',
    category: 'Accessories',
    tag: 'Sale',
    price: 85,
    originalPrice: 110,
    color: 'Espresso',
    sizes: ['S', 'M', 'L'],
    soldOutSizes: [],
    stock: 0,
    image: mx14,
    description:
      'A slim calfskin belt finished with a matte, angular buckle inspired by modernist architecture.',
    specs: {
      fit: 'True to size — 3cm width',
      material: 'Vegetable-tanned calfskin',
      care: 'Wipe with a soft dry cloth',
    },
  },
  {
    id: 'mx-15',
    name: 'Silk Twill Scarf',
    category: 'Accessories',
    tag: 'New In',
    price: 110,
    color: 'Ivory Print',
    sizes: ['One Size'],
    soldOutSizes: [],
    stock: 13,
    image: mx15,
    description:
      'A hand-finished silk twill scarf printed with the seasonal monochrome motif and rolled edges.',
    specs: {
      fit: 'One size — 90cm x 90cm',
      material: '100% mulberry silk twill',
      care: 'Dry clean only',
    },
  },
];

export const CATALOG_PRODUCTS = PRODUCTS;

/** Total stock still available for a product. */
export function getStockCount(product) {
  return typeof product?.stock === 'number' ? product.stock : 12;
}

/** Derived stock state used across cards, badges and the detail view. */
export function getStockState(product) {
  const count = getStockCount(product);
  if (count <= 0) {
    return { key: 'out', label: 'Sold Out', count, low: false, soldOut: true };
  }
  if (count <= 3) {
    return {
      key: 'low',
      label: `Only ${count} left`,
      count,
      low: true,
      soldOut: false,
    };
  }
  return { key: 'in', label: 'In Stock', count, low: false, soldOut: false };
}

/** A specific size may sell out independently of total stock. */
export function isSizeSoldOut(product, size) {
  return Array.isArray(product?.soldOutSizes)
    ? product.soldOutSizes.includes(size)
    : false;
}

/** True when the product as a whole, or the given size, cannot be bought. */
export function isUnavailable(product, size) {
  if (!product) return true;
  if (getStockState(product).soldOut) return true;
  return size ? isSizeSoldOut(product, size) : false;
}

export function getCollectionProducts(name) {
  if (!name || name === 'All') return CATALOG_PRODUCTS;
  if (name === 'Sale') {
    return CATALOG_PRODUCTS.filter(
      (p) => p.tag === 'Sale' || p.originalPrice
    );
  }
  return CATALOG_PRODUCTS.filter(
    (p) =>
      p.category.toLowerCase() === name.toLowerCase() ||
      p.tag.toLowerCase() === name.toLowerCase()
  );
}
