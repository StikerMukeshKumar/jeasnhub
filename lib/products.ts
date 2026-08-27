export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: "Jeans" | "Jackets" | "Shirts" | "Streetwear" | "Vintage" | "Accessories";
  price: number;
  originalPrice?: number;
  images: [string, string, ...string[]];
  sizes: string[];
  color: string;
  fit: string;
  condition: "New" | "Vintage — Excellent" | "Vintage — Good";
  description: string;
  measurements: { label: string; value: string }[];
  featured?: boolean;
  newArrival?: boolean;
  newDrop?: boolean;
};

const img = (seed: string, w = 900, h = 1150) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const discountOf = (p: Product) =>
  p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;

export const products: Product[] = [
  {
    id: "1",
    slug: "vintage-washed-blue-jeans",
    name: "Vintage Washed Blue Jeans",
    brand: "Jeans Hub Label",
    category: "Jeans",
    price: 2299,
    originalPrice: 2799,
    images: [img("jh-01a"), img("jh-01b")],
    sizes: ["28", "30", "32", "34", "36"],
    color: "Washed Blue",
    fit: "Straight Fit",
    condition: "New",
    description:
      "A five-pocket straight fit cut from mid-weight denim, stone-washed for a broken-in feel from the first wear.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "32 in" },
      { label: "Rise", value: "Mid" },
    ],
    featured: true,
    newDrop: true,
  },
  {
    id: "2",
    slug: "90s-relaxed-denim",
    name: "90s Relaxed Denim",
    brand: "Jeans Hub Archive",
    category: "Vintage",
    price: 2799,
    originalPrice: 3499,
    images: [img("jh-02a"), img("jh-02b")],
    sizes: ["30", "32", "34"],
    color: "Faded Indigo",
    fit: "Relaxed Fit",
    condition: "Vintage — Excellent",
    description:
      "Sourced from our 90s archive, this relaxed cut carries a decade of fading, whiskering, and honest wear.",
    measurements: [
      { label: "Waist", value: "Runs large" },
      { label: "Inseam", value: "30 in" },
      { label: "Rise", value: "Mid" },
    ],
    featured: true,
    newArrival: true,
  },
  {
    id: "3",
    slug: "raw-indigo-straight-fit",
    name: "Raw Indigo Straight Fit",
    brand: "Jeans Hub Label",
    category: "Jeans",
    price: 3499,
    images: [img("jh-03a"), img("jh-03b")],
    sizes: ["28", "30", "32", "34"],
    color: "Raw Indigo",
    fit: "Straight Fit",
    condition: "New",
    description:
      "Unwashed raw denim built to mould to you. Every crease is earned — expect the colour to deepen with age.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "32 in" },
      { label: "Rise", value: "Mid-high" },
    ],
    featured: true,
    newDrop: true,
  },
  {
    id: "4",
    slug: "distressed-black-denim",
    name: "Distressed Black Denim",
    brand: "Jeans Hub Label",
    category: "Jeans",
    price: 2599,
    originalPrice: 2999,
    images: [img("jh-04a"), img("jh-04b")],
    sizes: ["28", "30", "32", "34", "36"],
    color: "Washed Black",
    fit: "Slim Fit",
    condition: "New",
    description:
      "Slim fit black denim with hand-distressed knees and a deep tonal wash for an after-dark edge.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "31 in" },
      { label: "Rise", value: "Mid" },
    ],
    newArrival: true,
  },
  {
    id: "5",
    slug: "oversized-denim-jacket",
    name: "Oversized Denim Jacket",
    brand: "Jeans Hub Label",
    category: "Jackets",
    price: 3299,
    originalPrice: 3999,
    images: [img("jh-05a"), img("jh-05b")],
    sizes: ["S", "M", "L", "XL"],
    color: "Mid Wash Blue",
    fit: "Oversized",
    condition: "New",
    description:
      "A trucker silhouette cut generously for layering, finished with brass buttons and box-pleated pockets.",
    measurements: [
      { label: "Shoulder", value: "Dropped" },
      { label: "Length", value: "27 in" },
      { label: "Fit", value: "Oversized" },
    ],
    featured: true,
    newDrop: true,
  },
  {
    id: "6",
    slug: "carpenter-jeans",
    name: "Carpenter Jeans",
    brand: "Jeans Hub Utility",
    category: "Jeans",
    price: 2699,
    images: [img("jh-06a"), img("jh-06b")],
    sizes: ["30", "32", "34", "36"],
    color: "Dust Brown",
    fit: "Relaxed Fit",
    condition: "New",
    description:
      "Utility carpenter fit with a signature hammer loop and reinforced knees, built for movement.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "32 in" },
      { label: "Rise", value: "Mid" },
    ],
  },
  {
    id: "7",
    slug: "y2k-baggy-denim",
    name: "Y2K Baggy Denim",
    brand: "Jeans Hub Streetwear",
    category: "Streetwear",
    price: 2899,
    originalPrice: 3299,
    images: [img("jh-07a"), img("jh-07b")],
    sizes: ["28", "30", "32", "34"],
    color: "Light Blue",
    fit: "Baggy",
    condition: "New",
    description:
      "Wide-leg baggy denim with a lowered rise, pulling directly from the Y2K archive without irony.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Leg Opening", value: "Wide" },
      { label: "Rise", value: "Low" },
    ],
    featured: true,
    newArrival: true,
  },
  {
    id: "8",
    slug: "vintage-patchwork-jeans",
    name: "Vintage Patchwork Jeans",
    brand: "Jeans Hub Archive",
    category: "Vintage",
    price: 3199,
    images: [img("jh-08a"), img("jh-08b")],
    sizes: ["30", "32", "34"],
    color: "Multi Wash",
    fit: "Straight Fit",
    condition: "Vintage — Good",
    description:
      "A one-of-one patchwork rebuild from reclaimed denim panels — no two pairs are ever identical.",
    measurements: [
      { label: "Waist", value: "Check size chart" },
      { label: "Inseam", value: "31 in" },
      { label: "Rise", value: "Mid" },
    ],
    newDrop: true,
  },
  {
    id: "9",
    slug: "cropped-denim-jacket",
    name: "Cropped Denim Jacket",
    brand: "Jeans Hub Label",
    category: "Jackets",
    price: 2799,
    originalPrice: 3199,
    images: [img("jh-09a"), img("jh-09b")],
    sizes: ["S", "M", "L"],
    color: "Ice Blue",
    fit: "Cropped",
    condition: "New",
    description:
      "A cropped take on the classic trucker, bleached at the seams for a lived-in ice-wash finish.",
    measurements: [
      { label: "Length", value: "20 in" },
      { label: "Fit", value: "Boxy" },
      { label: "Closure", value: "Button" },
    ],
    newArrival: true,
  },
  {
    id: "10",
    slug: "washed-denim-overshirt",
    name: "Washed Denim Overshirt",
    brand: "Jeans Hub Label",
    category: "Shirts",
    price: 1899,
    images: [img("jh-10a"), img("jh-10b")],
    sizes: ["S", "M", "L", "XL"],
    color: "Steel Blue",
    fit: "Regular",
    condition: "New",
    description:
      "A heavyweight denim overshirt that layers as easily as it stands alone, garment-washed for softness.",
    measurements: [
      { label: "Length", value: "28 in" },
      { label: "Fit", value: "Regular" },
      { label: "Fabric", value: "9oz Denim" },
    ],
  },
  {
    id: "11",
    slug: "acid-wash-straight-jeans",
    name: "Acid Wash Straight Jeans",
    brand: "Jeans Hub Archive",
    category: "Vintage",
    price: 2499,
    originalPrice: 2899,
    images: [img("jh-11a"), img("jh-11b")],
    sizes: ["28", "30", "32", "34"],
    color: "Acid Grey",
    fit: "Straight Fit",
    condition: "Vintage — Excellent",
    description:
      "Archive acid wash pulled from our 80s bin — high contrast marbling that fades differently on every pair.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "30 in" },
      { label: "Rise", value: "High" },
    ],
    newDrop: true,
  },
  {
    id: "12",
    slug: "denim-cargo-pants",
    name: "Denim Cargo Pants",
    brand: "Jeans Hub Utility",
    category: "Streetwear",
    price: 2999,
    images: [img("jh-12a"), img("jh-12b")],
    sizes: ["30", "32", "34", "36"],
    color: "Olive Wash",
    fit: "Relaxed Fit",
    condition: "New",
    description:
      "Denim reworked into a cargo silhouette with utility pockets and a tapered ankle for a cleaner drape.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "31 in" },
      { label: "Rise", value: "Mid" },
    ],
    newArrival: true,
  },
  {
    id: "13",
    slug: "denim-tote-belt-set",
    name: "Denim Tote & Belt Set",
    brand: "Jeans Hub Label",
    category: "Accessories",
    price: 1499,
    images: [img("jh-13a"), img("jh-13b")],
    sizes: ["One Size"],
    color: "Washed Blue",
    fit: "One Size",
    condition: "New",
    description:
      "Off-cut denim reworked into a tote and matching webbing belt — nothing goes to waste on the cutting floor.",
    measurements: [
      { label: "Tote", value: "15 x 14 in" },
      { label: "Belt", value: "Adjustable" },
      { label: "Material", value: "Reclaimed Denim" },
    ],
  },
  {
    id: "14",
    slug: "double-knee-work-jeans",
    name: "Double Knee Work Jeans",
    brand: "Jeans Hub Utility",
    category: "Jeans",
    price: 2699,
    originalPrice: 3099,
    images: [img("jh-14a"), img("jh-14b")],
    sizes: ["30", "32", "34", "36"],
    color: "Indigo",
    fit: "Straight Fit",
    condition: "New",
    description:
      "Double-layered knee panels borrowed from workwear archives, built to outlast a season of hard use.",
    measurements: [
      { label: "Waist", value: "True to size" },
      { label: "Inseam", value: "32 in" },
      { label: "Rise", value: "Mid" },
    ],
    featured: true,
  },
  {
    id: "15",
    slug: "denim-bucket-hat",
    name: "Denim Bucket Hat",
    brand: "Jeans Hub Streetwear",
    category: "Accessories",
    price: 899,
    images: [img("jh-15a"), img("jh-15b")],
    sizes: ["One Size"],
    color: "Faded Blue",
    fit: "One Size",
    condition: "New",
    description: "A stone-washed bucket hat cut from surplus denim panels, unlined for warm-weather wear.",
    measurements: [
      { label: "Brim", value: "3 in" },
      { label: "Fit", value: "Adjustable strap" },
      { label: "Material", value: "Cotton Denim" },
    ],
    newArrival: true,
  },
  {
    id: "16",
    slug: "boxy-denim-shirt-jacket",
    name: "Boxy Denim Shirt-Jacket",
    brand: "Jeans Hub Label",
    category: "Shirts",
    price: 2199,
    originalPrice: 2599,
    images: [img("jh-16a"), img("jh-16b")],
    sizes: ["S", "M", "L", "XL"],
    color: "Dark Indigo",
    fit: "Boxy",
    condition: "New",
    description:
      "Somewhere between a shirt and a jacket — a boxy denim layer with dropped shoulders and a curved hem.",
    measurements: [
      { label: "Length", value: "29 in" },
      { label: "Fit", value: "Boxy" },
      { label: "Fabric", value: "8oz Denim" },
    ],
    newDrop: true,
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const categories = ["Jeans", "Jackets", "Shirts", "Streetwear", "Vintage", "Accessories"] as const;
export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes))).sort();
export const allColors = Array.from(new Set(products.map((p) => p.color)));
export const allBrands = Array.from(new Set(products.map((p) => p.brand)));
export const allFits = Array.from(new Set(products.map((p) => p.fit)));
