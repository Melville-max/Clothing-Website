export type CollectionKey = "classics" | "outerwear" | "season";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface GalleryImage {
  id: number;
  label: string;
  zoom?: number;
  origin?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  collection: CollectionKey;
  price: number;
  tag?: string;
  short: string;
  description: string;
  colors: ProductColor[];
  sizes: string[];
  sizeType: "tops" | "bottoms";
  gallery: GalleryImage[];
  material: string[];
  care: string[];
}

/* Exact OAKORY palette, expressed as selectable garment colours */
export const C = {
  ivory: { name: "Ivory Cream", hex: "#F4F1DE" },
  beige: { name: "Warm Beige", hex: "#D4C4A8" },
  sage: { name: "Muted Sage", hex: "#778D7A" },
  slate: { name: "Slate Blue", hex: "#415A77" },
  dark: { name: "Dark Navy", hex: "#1B263B" },
  navy: { name: "Deep Navy", hex: "#0D1B2A" },
} as const;

const base = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;

/** Fixed-crop product imagery (card / thumbnail / modal) */
export const px = (id: number, w: number, h: number) => `${base(id)}&fit=crop&w=${w}&h=${h}`;
/** Natural-ratio editorial imagery */
export const pxw = (id: number, w: number) => `${base(id)}&w=${w}`;
export const pxSet = (id: number, widths = [800, 1280, 1920, 2560]) =>
  widths.map((w) => `${pxw(id, w)} ${w}w`).join(", ");

export const IMAGES = {
  hero: 33401556,
  essential: 8346923,
  outerwear: 5120182,
  about1: 9558913,
  about2: 33401555,
  finale: 7578398,
};

const SIZES = ["XS", "S", "M", "L", "XL"];
const WAIST = ["30", "32", "34", "36", "38"];

export const products: Product[] = [
  {
    id: "oxford-shirt",
    name: "The Oxford Shirt",
    category: "Oxford Shirts",
    collection: "classics",
    price: 128,
    tag: "Bestseller",
    short: "Brushed long-staple cotton with a softly rolled collar.",
    description:
      "Our signature Oxford, woven from long-staple cotton and garment-washed for a lived-in softness from the very first wear. A softly rolled button-down collar, mother-of-pearl buttons and a relaxed, considered drape.",
    colors: [C.ivory, C.slate, C.navy],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 30220604, label: "Front" },
      { id: 9289079, label: "Back" },
      { id: 30220604, label: "Detail", zoom: 2, origin: "50% 28%" },
      { id: 17315934, label: "Fabric" },
    ],
    material: ["100% long-staple Egyptian cotton", "Mother-of-pearl buttons", "Garment washed"],
    care: ["Machine wash cold, 30°C", "Wash with similar colours", "Warm iron on reverse", "Do not tumble dry"],
  },
  {
    id: "essential-tee",
    name: "Essential Heavy Tee",
    category: "Premium T-Shirts",
    collection: "classics",
    price: 68,
    tag: "Essential",
    short: "A 220gsm supima jersey tee with a clean, architectural neck.",
    description:
      "The tee, perfected. Cut from dense 220gsm supima cotton jersey that holds its shape wash after wash. A clean ribbed crew, a boxy-yet-refined fit and a hem that falls exactly where it should.",
    colors: [C.ivory, C.beige, C.navy],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 9775825, label: "Front" },
      { id: 9775824, label: "Side" },
      { id: 7665789, label: "Back" },
      { id: 9775825, label: "Detail", zoom: 2.1, origin: "50% 22%" },
    ],
    material: ["100% supima cotton jersey, 220gsm", "Pre-shrunk and enzyme washed", "Ribbed crew neck"],
    care: ["Machine wash cold, 30°C", "Wash inside out", "Tumble dry low", "Cool iron if needed"],
  },
  {
    id: "linen-shirt",
    name: "Washed Linen Shirt",
    category: "Linen Shirts",
    collection: "classics",
    price: 148,
    tag: "Seasonal",
    short: "Breathable Belgian linen, stone-washed for an easy, airy hand.",
    description:
      "Woven from Belgian flax and stone-washed to a gentle softness, this shirt breathes through the warmest days. An open camp collar and a relaxed cut make it equally at home buttoned up or worn loose over a tee.",
    colors: [C.beige, C.sage, C.ivory],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 22441297, label: "Front" },
      { id: 8788679, label: "Side" },
      { id: 8483478, label: "Back" },
      { id: 22441297, label: "Detail", zoom: 2, origin: "50% 30%" },
    ],
    material: ["100% Belgian flax linen", "Stone washed", "Corozo nut buttons"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade", "Iron damp for a crisp finish", "Linen creases naturally"],
  },
  {
    id: "weekend-jean",
    name: "The Weekend Jean",
    category: "Casual Wear",
    collection: "classics",
    price: 158,
    short: "Relaxed straight-leg denim in a rinsed, mid-weight Japanese cotton.",
    description:
      "A relaxed straight leg in 12oz Japanese selvedge-style denim, rinsed for a deep, even tone. Built to be worn daily and to fade beautifully, with a mid-rise waist and a clean, uncomplicated finish.",
    colors: [C.slate, C.navy, C.dark],
    sizes: WAIST,
    sizeType: "bottoms",
    gallery: [
      { id: 24779116, label: "Front" },
      { id: 8217366, label: "Side" },
      { id: 30220592, label: "Back" },
      { id: 24779116, label: "Detail", zoom: 2, origin: "50% 70%" },
    ],
    material: ["100% organic cotton denim, 12oz", "Cotton pocketing", "Corozo buttons"],
    care: ["Wash cold, inside out, sparingly", "Line dry", "Do not bleach"],
  },
  {
    id: "field-jacket",
    name: "The Field Jacket",
    category: "Designer Jackets",
    collection: "outerwear",
    price: 398,
    tag: "New",
    short: "A water-resistant cotton-twill jacket with a softly structured shoulder.",
    description:
      "Our modern take on the field jacket: dense cotton twill with a water-resistant finish, a softly structured shoulder and four generous pockets. Lined in cotton poplin, it layers effortlessly from the first chill to deep winter.",
    colors: [C.sage, C.beige, C.navy],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 8454520, label: "Front" },
      { id: 6995566, label: "Side" },
      { id: 19441407, label: "Back" },
      { id: 8454520, label: "Detail", zoom: 2, origin: "50% 40%" },
    ],
    material: ["Outer: 100% cotton twill, water-resistant", "Lining: cotton poplin", "Horn-effect buttons"],
    care: ["Dry clean recommended", "Spot clean with damp cloth", "Do not tumble dry"],
  },
  {
    id: "dune-trench",
    name: "The Dune Trench",
    category: "Designer Jackets",
    collection: "outerwear",
    price: 520,
    tag: "Signature",
    short: "A fluid gabardine trench with a storm flap and a generous, easy hem.",
    description:
      "The trench, reimagined for the way you live now. Cut from fluid cotton gabardine with a storm flap, a waist belt and an unhurried, generous length. Tailored in our Milan atelier and finished entirely by hand.",
    colors: [C.beige, C.navy],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 5120182, label: "Front" },
      { id: 31240957, label: "Side" },
      { id: 5120182, label: "Detail", zoom: 2.2, origin: "35% 45%" },
    ],
    material: ["100% cotton gabardine", "Viscose lining", "Corozo buttons"],
    care: ["Dry clean only", "Store on a wide hanger", "Steam to refresh"],
  },
  {
    id: "check-overcoat",
    name: "Check Wool Overcoat",
    category: "Seasonal Collection",
    collection: "outerwear",
    price: 640,
    tag: "Seasonal",
    short: "A single-breasted overcoat in a soft Italian wool-blend check.",
    description:
      "A single-breasted overcoat in a quiet, tonal check woven in northern Italy. Cut long and clean with a notch lapel, hand-set sleeves and a lining of soft cupro for effortless movement.",
    colors: [C.beige, C.slate],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 3765538, label: "Front" },
      { id: 19441381, label: "Side" },
      { id: 3765538, label: "Detail", zoom: 2, origin: "50% 35%" },
    ],
    material: ["80% virgin wool, 20% cashmere", "Cupro lining", "Horn buttons"],
    care: ["Dry clean only", "Brush gently along the nap", "Rest between wears"],
  },
  {
    id: "merino-crew",
    name: "Merino Crewneck",
    category: "Knitwear",
    collection: "season",
    price: 188,
    tag: "New",
    short: "Fine-gauge extra-fine merino with a rib-trimmed, relaxed fit.",
    description:
      "Knitted from extra-fine 15.5-micron merino, this crewneck is light, warm and remarkably soft. A relaxed shoulder, rib-trimmed cuffs and a fully fashioned finish make it the knit you'll reach for most.",
    colors: [C.sage, C.ivory, C.navy],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 19605098, label: "Front" },
      { id: 18645864, label: "Texture" },
      { id: 5475173, label: "Fabric" },
      { id: 19605098, label: "Detail", zoom: 2, origin: "50% 30%" },
    ],
    material: ["100% extra-fine merino wool", "Fully fashioned knit", "Responsibly sourced"],
    care: ["Hand wash cool", "Dry flat", "Fold — do not hang", "Use a fabric shaver for pilling"],
  },
  {
    id: "cashmere-turtleneck",
    name: "Cashmere Turtleneck",
    category: "Knitwear",
    collection: "season",
    price: 295,
    tag: "New",
    short: "Mongolian cashmere in a fluid, close-to-body rollneck.",
    description:
      "Spun from Grade-A Mongolian cashmere, this rollneck is cloud-soft and quietly luxurious. Close to the body without clinging, with a double-folded neck that sits just so.",
    colors: [C.beige, C.slate, C.ivory],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 9558913, label: "Front" },
      { id: 14641430, label: "Texture" },
      { id: 9558913, label: "Detail", zoom: 2.1, origin: "50% 25%" },
    ],
    material: ["100% Grade-A cashmere", "Double-fold neck", "Fully fashioned"],
    care: ["Hand wash cool with wool shampoo", "Dry flat away from heat", "Store folded"],
  },
  {
    id: "tailored-trouser",
    name: "Pleated Tailored Trouser",
    category: "Tailored Trousers",
    collection: "season",
    price: 178,
    short: "A high-rise, single-pleat trouser in a fluid wool-blend twill.",
    description:
      "A high-rise trouser with a single forward pleat and a wide, fluid leg. Cut from a wool-blend twill with just enough weight to fall cleanly, finished with a hidden extended waistband.",
    colors: [C.slate, C.beige, C.navy],
    sizes: WAIST,
    sizeType: "bottoms",
    gallery: [
      { id: 15221657, label: "Front" },
      { id: 9464625, label: "Side" },
      { id: 41355015, label: "Back" },
      { id: 15221657, label: "Detail", zoom: 2, origin: "50% 70%" },
    ],
    material: ["70% wool, 30% polyester twill", "Cotton pocketing", "Hidden extended waistband"],
    care: ["Dry clean or gentle wool cycle", "Press with a cloth", "Hang from the hem"],
  },
  {
    id: "unstructured-blazer",
    name: "Unstructured Blazer",
    category: "Designer Jackets",
    collection: "season",
    price: 348,
    tag: "New",
    short: "A softly tailored, half-lined blazer with a quiet, easy shoulder.",
    description:
      "Tailoring without the weight. This half-lined, unstructured blazer drapes with the ease of a cardigan and the polish of a suit jacket — a wardrobe cornerstone for every season.",
    colors: [C.slate, C.beige, C.dark],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 33401555, label: "Front" },
      { id: 6467707, label: "Side" },
      { id: 33401555, label: "Detail", zoom: 2, origin: "50% 35%" },
    ],
    material: ["Wool, silk and linen blend", "Half-lined in cupro", "Natural shell buttons"],
    care: ["Dry clean only", "Steam to refresh", "Hang on a shaped hanger"],
  },
  {
    id: "sand-linen-suit",
    name: "Sand Linen Suit",
    category: "Seasonal Collection",
    collection: "season",
    price: 460,
    tag: "Seasonal",
    short: "A breezy two-piece in washed linen, made for long, warm evenings.",
    description:
      "A relaxed two-piece in pure washed linen — an unlined jacket and matching pleated trouser. Sold as a set, designed to be worn together or apart throughout the warmer months.",
    colors: [C.beige, C.sage],
    sizes: SIZES,
    sizeType: "tops",
    gallery: [
      { id: 31240957, label: "Front" },
      { id: 6467707, label: "Side" },
      { id: 31240957, label: "Detail", zoom: 2, origin: "50% 40%" },
    ],
    material: ["100% washed linen", "Unlined jacket", "Pleated matching trouser"],
    care: ["Dry clean or gentle hand wash", "Line dry", "Iron damp"],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const byIds = (ids: string[]) => ids.map((id) => getProduct(id)!).filter(Boolean);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const formatPriceExact = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(n);
