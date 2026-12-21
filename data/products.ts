import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "stoneware-dinner-plates",
    name: "Stoneware Dinner Plates",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/stoneware-dinner-plates-1.jpg", "/products/stoneware-dinner-plates-2.jpg"],
    shortDescription: "Stoneware plates, celadon and clay",
    description:
      "A set of four stoneware dinner plates. One glaze is a fluted celadon; the other is a warmer clay slip. Made for a weekday meal as much as a Saturday table.",
    features: ["Set of 4", "Stoneware", "Two glaze options", "Dishwasher safe"],
    specifications: { Material: "Stoneware", Set: "4 plates", Glazes: "Celadon / clay", Care: "Dishwasher safe" },
    price: 68,
    rating: 4.8,
    reviews: 214,
    stock: 42,
    featured: true,
    bestseller: true,
    sku: "NF-HM-001",
    variants: [{ name: "Color", options: ["Celadon", "Clay"] }],
  },
  {
    id: "p2",
    slug: "oak-cutting-board",
    name: "Wooden Cutting Board",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/oak-cutting-board-1.jpg", "/products/oak-cutting-board-2.jpg"],
    shortDescription: "Hardwood board with a handle",
    description:
      "A wooden board for chopping, cheese, or a simple spread. One shape is a handled rectangle; the other is a longer paddle. Oil it now and then.",
    features: ["Hardwood", "Handle for hanging", "Prep or serving", "Hand wash"],
    specifications: { Material: "Wood", Use: "Prep / serving", Shape: "Handled board", Care: "Hand wash, oil occasionally" },
    price: 86,
    rating: 4.9,
    reviews: 178,
    stock: 28,
    featured: true,
    sku: "NF-HM-002",
  },
  {
    id: "p3",
    slug: "waffle-bath-towels",
    name: "Cotton Bath Towels",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/waffle-bath-towels-1.jpg", "/products/waffle-bath-towels-2.jpg"],
    shortDescription: "Terry pair with a woven stripe",
    description:
      "A pair of cotton terry bath towels with a simple woven stripe. Soft after a shower, and they hang neatly on a ladder or hook.",
    features: ["Set of 2", "Cotton terry", "Woven stripe", "Machine wash"],
    specifications: { Material: "Cotton terry", Set: "2 towels", Stripe: "Woven band", Care: "Machine wash" },
    price: 64,
    salePrice: 54,
    rating: 4.7,
    reviews: 312,
    stock: 70,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "NF-HM-003",
    variants: [{ name: "Color", options: ["Ivory", "Stone"] }],
  },
  {
    id: "p4",
    slug: "everyday-mug",
    name: "Everyday Ceramic Mug",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/everyday-mug-1.jpg", "/products/everyday-mug-2.jpg"],
    shortDescription: "Rounded cup, looped handle",
    description:
      "A ceramic mug with a rounded body and a looped handle. One is a speckled studio cup; the other is a clean white diner mug. For coffee or tea.",
    features: ["Ceramic", "Looped handle", "Microwave safe", "Dishwasher safe"],
    specifications: { Material: "Ceramic", Use: "Coffee / tea", Handle: "Looped", Care: "Dishwasher safe" },
    price: 18,
    rating: 4.9,
    reviews: 428,
    stock: 140,
    featured: true,
    bestseller: true,
    sku: "NF-HM-004",
    variants: [{ name: "Color", options: ["Speckled", "Cream"] }],
  },
  {
    id: "p5",
    slug: "woven-wool-rug",
    name: "Patterned Woven Rug",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/woven-wool-rug-1.jpg", "/products/woven-wool-rug-2.jpg"],
    shortDescription: "Bordered field, woven textile",
    description:
      "A patterned woven rug with a bordered field. It sits well in a sitting room — a textile for the floor, not a hallway runner.",
    features: ["Woven textile", "Bordered pattern", "Area rug", "Professional clean"],
    specifications: { Material: "Woven textile", Type: "Area rug", Pattern: "Bordered field", Care: "Professional clean" },
    price: 248,
    rating: 4.7,
    reviews: 64,
    stock: 12,
    featured: true,
    sku: "NF-HM-005",
  },
  {
    id: "p6",
    slug: "glass-table-lamp",
    name: "Glass Table Lamp",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/glass-table-lamp-1.jpg", "/products/glass-table-lamp-2.jpg"],
    shortDescription: "Clear shade, warm bulb",
    description:
      "A compact bedside lamp with a clear glass shade and a simple metal arm. The light is warm. The switch is on the cord.",
    features: ["Glass shade", "Metal arm", "In-line switch", "Uses a standard bulb"],
    specifications: { Height: "16 in", Shade: "Glass", Base: "Wood / metal", Bulb: "E26, not included" },
    price: 78,
    rating: 4.6,
    reviews: 91,
    stock: 34,
    sku: "NF-HM-006",
  },
  {
    id: "p7",
    slug: "walnut-wall-clock",
    name: "Walnut Wall Clock",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/walnut-wall-clock-1.jpg", "/products/walnut-wall-clock-2.jpg"],
    shortDescription: "Silent sweep, 12 inches",
    description:
      "A round walnut clock with a silent sweep and simple numerals. It sits quietly on a wall without asking for attention.",
    features: ["Walnut frame", "Silent quartz movement", "Easy-read numerals", "Requires 1 AA battery"],
    specifications: { Diameter: "12 in", Material: "Walnut / glass", Movement: "Silent sweep", Battery: "AA, not included" },
    price: 52,
    rating: 4.5,
    reviews: 77,
    stock: 40,
    newArrival: true,
    sku: "NF-HM-007",
  },
  {
    id: "p8",
    slug: "enamel-pendant-light",
    name: "Enamel Pendant Light",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/enamel-pendant-light-1.jpg", "/products/enamel-pendant-light-2.jpg"],
    shortDescription: "Factory shade, 12-inch drop",
    description:
      "An enamel dome pendant with a clean interior. Hang it over a table or a counter. The light is directed, not decorative.",
    features: ["Enamel steel shade", "Adjustable cord", "Hardwire canopy", "Uses a standard bulb"],
    specifications: { Shade: "12 in diameter", Finish: "Enamel", Cord: "Adjustable", Bulb: "E26, not included" },
    price: 94,
    rating: 4.6,
    reviews: 58,
    stock: 22,
    sku: "NF-HM-008",
  },
  {
    id: "p9",
    slug: "wool-lounge-chair",
    name: "Wool Lounge Chair",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/wool-lounge-chair-1.jpg", "/products/wool-lounge-chair-2.jpg"],
    shortDescription: "Upholstered seat, wood legs",
    description:
      "A compact lounge chair in a wool-blend cloth, with tapered wood legs. One is enough beside a lamp; two make a conversation.",
    features: ["Wool-blend upholstery", "Hardwood legs", "Supportive seat", "Arrives assembled"],
    specifications: { Width: "28 in", Depth: "32 in", Height: "33 in", Upholstery: "Wool blend" },
    price: 398,
    rating: 4.7,
    reviews: 41,
    stock: 8,
    sku: "NF-HM-009",
    variants: [{ name: "Color", options: ["Mustard", "Oat"] }],
  },
  {
    id: "p27",
    slug: "tufted-accent-chair",
    name: "Tufted Accent Chair",
    category: "Home & Living",
    categorySlug: "home-living",
    images: ["/products/tufted-accent-chair-1.jpg", "/products/tufted-accent-chair-2.jpg"],
    shortDescription: "Buttoned back, turned legs",
    description:
      "A compact tufted chair with a buttoned back and turned legs. One is enough in a corner; it does not need a matching pair.",
    features: ["Tufted back", "Turned wood legs", "Compact footprint", "Arrives assembled"],
    specifications: { Width: "26 in", Depth: "28 in", Height: "32 in", Upholstery: "Cotton blend" },
    price: 348,
    rating: 4.6,
    reviews: 33,
    stock: 6,
    newArrival: true,
    sku: "NF-HM-010",
    variants: [{ name: "Color", options: ["Ivory"] }],
  },
  {
    id: "p10",
    slug: "potting-scoop",
    name: "Potting Scoop",
    category: "Outdoors",
    categorySlug: "outdoors",
    images: ["/products/potting-scoop-1.jpg", "/products/potting-scoop-2.jpg"],
    shortDescription: "Deep scoop for soil and mix",
    description:
      "A deep potting scoop for moving soil, mix, and compost without a mess of back-and-forth. Pair it with a pair of shears and a pot.",
    features: ["Deep bowl", "Comfort grip", "Hanging hole", "Indoor or outdoor use"],
    specifications: { Material: "Polypropylene", Length: "12 in", Use: "Potting / soil", Care: "Rinse after use" },
    price: 16,
    rating: 4.5,
    reviews: 118,
    stock: 90,
    newArrival: true,
    sku: "NF-OD-001",
  },
  {
    id: "p11",
    slug: "haworthia-planter",
    name: "Haworthia Planter",
    category: "Outdoors",
    categorySlug: "outdoors",
    images: ["/products/haworthia-planter-1.jpg", "/products/haworthia-planter-2.jpg"],
    shortDescription: "Small succulent in a glazed pot",
    description:
      "A haworthia in a simple glazed pot. It wants a bright sill and infrequent water. A plant that does not ask much.",
    features: ["Live haworthia", "Glazed pot", "Drainage", "Care card included"],
    specifications: { Plant: "Haworthia", Pot: "4 in", Light: "Bright, indirect", Water: "Spare" },
    price: 22,
    rating: 4.6,
    reviews: 83,
    stock: 48,
    sku: "NF-OD-002",
  },
  {
    id: "p12",
    slug: "terracotta-cactus",
    name: "Terracotta Cactus",
    category: "Outdoors",
    categorySlug: "outdoors",
    images: ["/products/terracotta-cactus-1.jpg", "/products/terracotta-cactus-2.jpg"],
    shortDescription: "Column cactus in clay",
    description:
      "A small column cactus in an unglazed terracotta pot. Leave it in a window and mostly leave it alone.",
    features: ["Live cactus", "Terracotta pot", "Unglazed clay", "Care card included"],
    specifications: { Plant: "Column cactus", Pot: "4 in terracotta", Light: "Direct sun", Water: "Rare" },
    price: 18,
    rating: 4.5,
    reviews: 71,
    stock: 55,
    sku: "NF-OD-003",
  },
  {
    id: "p13",
    slug: "canvas-market-tote",
    name: "Canvas Market Tote",
    category: "Outdoors",
    categorySlug: "outdoors",
    images: ["/products/canvas-market-tote-1.jpg", "/products/canvas-market-tote-2.jpg"],
    shortDescription: "Open top, short handles",
    description:
      "A stout canvas tote with short handles and a wide opening. For the market, the garden, or whatever does not need a zipper.",
    features: ["Heavy canvas", "Reinforced handles", "Open top", "Folds flat"],
    specifications: { Material: "Cotton canvas", Size: "16 × 14 × 6 in", Handles: "Short", Care: "Spot clean" },
    price: 42,
    rating: 4.7,
    reviews: 256,
    stock: 80,
    bestseller: true,
    sku: "NF-OD-004",
    variants: [{ name: "Color", options: ["Natural", "Khaki"] }],
  },
  {
    id: "p14",
    slug: "leather-daypack",
    name: "Leather Daypack",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/leather-daypack-1.jpg", "/products/leather-daypack-2.jpg"],
    shortDescription: "Full-grain leather, one pocket",
    description:
      "A full-grain leather daypack with a front pocket and a quiet silhouette. It takes a crease and keeps it. For a day in town or a short train.",
    features: ["Full-grain leather", "Front pocket", "Adjustable straps", "Top handle"],
    specifications: { Material: "Leather", Size: "16 × 12 × 5 in", Pocket: "1 exterior", Strap: "Adjustable" },
    price: 168,
    rating: 4.8,
    reviews: 143,
    stock: 20,
    featured: true,
    bestseller: true,
    sku: "NF-TR-001",
    variants: [{ name: "Color", options: ["Chestnut", "Cognac"] }],
  },
  {
    id: "p15",
    slug: "canvas-daypack",
    name: "Canvas Daypack",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/canvas-daypack-1.jpg", "/products/canvas-daypack-2.jpg"],
    shortDescription: "Olive canvas, leather straps",
    description:
      "A canvas backpack with leather trim, a flap closure, and buckle straps. Enough for a sweater, a notebook, and the day's paper.",
    features: ["Cotton canvas", "Leather trim", "Buckle straps", "Flap closure"],
    specifications: { Material: "Canvas / leather trim", Closure: "Flap with buckles", Color: "Olive", Care: "Spot clean" },
    price: 78,
    rating: 4.6,
    reviews: 97,
    stock: 36,
    sku: "NF-TR-002",
  },
  {
    id: "p16",
    slug: "leather-bifold",
    name: "Leather Bifold",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/leather-bifold-1.jpg", "/products/leather-bifold-2.jpg"],
    shortDescription: "Slim six-card wallet",
    description:
      "A slim leather bifold that holds cards and a folded bill. No snap. It thins a pocket rather than filling it.",
    features: ["Full-grain leather", "Card slots", "Bill sleeve", "Unlined"],
    specifications: { Material: "Leather", Slots: "6", Size: "4.3 × 3.4 in", Closure: "None" },
    price: 38,
    rating: 4.6,
    reviews: 205,
    stock: 75,
    sku: "NF-TR-003",
    variants: [{ name: "Color", options: ["Chestnut", "Dark brown"] }],
  },
  {
    id: "p17",
    slug: "pocket-notebook",
    name: "Hardcover Notebook",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/pocket-notebook-1.jpg", "/products/pocket-notebook-2.jpg"],
    shortDescription: "Bound pages for notes and lists",
    description:
      "A hardcover notebook for lists, maps, and whatever you don't want on a phone. Lined paper, a stitched binding, and a cover that holds up in a bag.",
    features: ["Hardcover", "Lined pages", "Stitched binding", "Fits a bag or desk"],
    specifications: { Cover: "Hardcover", Paper: "Lined", Binding: "Bound", Use: "Notes / lists" },
    price: 28,
    rating: 4.7,
    reviews: 134,
    stock: 88,
    newArrival: true,
    sku: "NF-TR-004",
  },
  {
    id: "p18",
    slug: "cotton-dress-shirt",
    name: "Cotton Dress Shirt",
    category: "Apparel",
    categorySlug: "apparel",
    images: ["/products/cotton-dress-shirt-1.jpg", "/products/cotton-dress-shirt-2.jpg"],
    shortDescription: "Poplin, regular collar",
    description:
      "A cotton poplin shirt with a regular collar and a clean placket. Wear it under a jacket or open over a tee. It irons, if you insist.",
    features: ["Cotton poplin", "Regular collar", "Single-needle stitching", "Regular fit"],
    specifications: { Material: "100% cotton", Fit: "Regular", Care: "Machine wash cold", Collar: "Standard" },
    price: 88,
    rating: 4.7,
    reviews: 163,
    stock: 44,
    sku: "NF-AP-001",
    variants: [
      { name: "Color", options: ["White", "Navy", "Burgundy"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
  },
  {
    id: "p19",
    slug: "wool-watch-cap",
    name: "Wool Watch Cap",
    category: "Apparel",
    categorySlug: "apparel",
    images: ["/products/wool-watch-cap-1.jpg", "/products/wool-watch-cap-2.jpg"],
    shortDescription: "Ribbed knit, folds or not",
    description:
      "A ribbed wool watch cap that covers the ears without a cuff the size of a hatbox. No badge that needs explaining.",
    features: ["Wool rib knit", "Fine gauge", "One size", "Folds or wears tall"],
    specifications: { Material: "Wool", Fit: "One size", Gauge: "Rib", Care: "Hand wash" },
    price: 36,
    rating: 4.8,
    reviews: 198,
    stock: 60,
    newArrival: true,
    sku: "NF-AP-002",
    variants: [{ name: "Color", options: ["Forest", "Clay", "Oat"] }],
  },
  {
    id: "p20",
    slug: "field-jacket",
    name: "Field Jacket",
    category: "Apparel",
    categorySlug: "apparel",
    images: ["/products/field-jacket-1.jpg", "/products/field-jacket-2.jpg"],
    shortDescription: "Four pockets, cotton shell",
    description:
      "A cotton field jacket with four pockets and a simple collar. Unlined enough for spring, useful as a layer in fall.",
    features: ["Cotton shell", "Four pockets", "Button front", "Regular fit"],
    specifications: { Material: "Cotton", Fit: "Regular", Lining: "Lightweight", Care: "Machine wash cold" },
    price: 188,
    rating: 4.8,
    reviews: 94,
    stock: 20,
    featured: true,
    sku: "NF-AP-003",
    variants: [
      { name: "Color", options: ["Olive", "Khaki"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
  },
  {
    id: "p21",
    slug: "washed-ball-cap",
    name: "Washed Ball Cap",
    category: "Apparel",
    categorySlug: "apparel",
    images: ["/products/washed-ball-cap-1.jpg", "/products/washed-ball-cap-2.jpg"],
    shortDescription: "Unstructured, short brim",
    description:
      "An unstructured washed cap with a short brim and an adjustable strap. It sits rather than perches.",
    features: ["Washed cotton", "Unstructured crown", "Adjustable strap", "Short brim"],
    specifications: { Material: "Cotton twill", Fit: "Adjustable", Panels: "6", Brim: "Pre-curved" },
    price: 32,
    rating: 4.5,
    reviews: 112,
    stock: 70,
    sku: "NF-AP-004",
    variants: [{ name: "Color", options: ["Charcoal"] }],
  },
  {
    id: "p22",
    slug: "cotton-bomber",
    name: "Cotton Bomber",
    category: "Apparel",
    categorySlug: "apparel",
    images: ["/products/cotton-bomber-1.jpg", "/products/cotton-bomber-2.jpg"],
    shortDescription: "Light shell, rib cuffs",
    description:
      "A light cotton bomber with rib cuffs and a clean zip. Not a ski jacket. A layer for a cool evening.",
    features: ["Cotton shell", "Rib cuffs and hem", "Zip front", "Two pockets"],
    specifications: { Material: "Cotton", Fit: "Regular", Closure: "Zip", Care: "Machine wash cold" },
    price: 128,
    rating: 4.6,
    reviews: 72,
    stock: 24,
    sku: "NF-AP-005",
    variants: [
      { name: "Color", options: ["Clay", "Navy"] },
      { name: "Size", options: ["S", "M", "L", "XL"] },
    ],
  },
  {
    id: "p23",
    slug: "stoneware-vases",
    name: "Ceramic Vase",
    category: "Gifts",
    categorySlug: "gifts",
    images: ["/products/stoneware-vases-1.jpg", "/products/stoneware-vases-2.jpg"],
    shortDescription: "Glazed ceramic, two finishes",
    description:
      "A ceramic vase for a few stems rather than a bouquet. Choose a rounded celadon jar or a taller forest-green vessel. They sit well together or apart.",
    features: ["Ceramic", "Two glaze options", "For stems or dried grass", "Hand wash"],
    specifications: { Material: "Ceramic", Finishes: "Celadon / forest", Use: "Stems / dried arrangements", Care: "Hand wash" },
    price: 54,
    rating: 4.7,
    reviews: 64,
    stock: 30,
    newArrival: true,
    sku: "NF-GF-001",
    variants: [{ name: "Color", options: ["Celadon", "Forest"] }],
  },
  {
    id: "p24",
    slug: "stoneware-tea-set",
    name: "Stoneware Teapot",
    category: "Gifts",
    categorySlug: "gifts",
    images: ["/products/stoneware-tea-set-1.jpg", "/products/stoneware-tea-set-2.jpg"],
    shortDescription: "Ceramic pot for steeping tea",
    description:
      "A round ceramic teapot for steeping and pouring loose-leaf or bagged tea. The glaze is quiet. It sits well on a table without a matching tray.",
    features: ["Ceramic teapot", "For loose leaf or bags", "Lidded pot", "Hand wash"],
    specifications: { Includes: "Teapot", Material: "Ceramic", Use: "Loose leaf or bags", Care: "Hand wash" },
    price: 64,
    rating: 4.6,
    reviews: 49,
    stock: 26,
    sku: "NF-GF-002",
  },
  {
    id: "p26",
    slug: "espresso-cups",
    name: "Espresso Cup",
    category: "Gifts",
    categorySlug: "gifts",
    images: ["/products/espresso-cups-1.jpg", "/products/espresso-cups-2.jpg"],
    shortDescription: "Small white ceramic cup",
    description:
      "A small white ceramic cup sized for espresso or a short coffee, not for a commute mug.",
    features: ["Ceramic", "Espresso size", "White glaze", "Dishwasher safe"],
    specifications: { Material: "Ceramic", Use: "Espresso / short coffee", Color: "White", Care: "Dishwasher safe" },
    price: 36,
    rating: 4.7,
    reviews: 88,
    stock: 44,
    bestseller: true,
    sku: "NF-GF-003",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
