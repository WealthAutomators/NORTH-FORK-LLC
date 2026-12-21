import { Feature, HeroSlide, PromoBanner, EditorialCollection } from "@/types";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export const utilityBarMessage = `Free shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)}+`;

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    eyebrow: "NORTH FORK",
    headline: "For the way you live away.",
    description:
      "Goods for the house, the garden path, and the weekend bag — chosen for use, not for show.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "New arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const shopCollections: EditorialCollection[] = [
  {
    slug: "home-living",
    name: "Home & Living",
    description: "Table, textile, and light for rooms that stay in use.",
    image: "/categories/home-living.jpg",
    href: "/categories/home-living",
  },
  {
    slug: "outdoors",
    name: "Outdoors",
    description: "Garden tools, planters, and a tote for unhurried days.",
    image: "/categories/outdoors.jpg",
    href: "/categories/outdoors",
  },
  {
    slug: "travel",
    name: "Travel",
    description: "Daypacks and small kits packed for a short escape.",
    image: "/categories/travel.jpg",
    href: "/categories/travel",
  },
  {
    slug: "gifts",
    name: "Gifts",
    description: "Objects that feel considered, not ceremonial.",
    image: "/categories/gifts.jpg",
    href: "/categories/gifts",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free shipping over $75",
    description: "Standard delivery in 3–5 business days.",
  },
  {
    id: "2",
    icon: "rotate",
    title: "30-day returns",
    description: "Send it back unused, in original packaging.",
  },
  {
    id: "3",
    icon: "star",
    title: "Chosen for use",
    description: "A smaller catalog, with pieces meant to last.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "waffle-bath-towels",
] as const;

export const homepageFeaturedSlugs = [
  "stoneware-dinner-plates",
  "leather-daypack",
  "field-jacket",
  "oak-cutting-board",
  "everyday-mug",
  "canvas-market-tote",
  "cotton-dress-shirt",
  "stoneware-vases",
] as const;

export const homepageNewArrivalSlugs = [
  "walnut-wall-clock",
  "potting-scoop",
  "wool-watch-cap",
  "stoneware-vases",
  "pocket-notebook",
  "tufted-accent-chair",
] as const;

export const homepageBestsellerSlugs = [
  "waffle-bath-towels",
  "stoneware-dinner-plates",
  "canvas-market-tote",
  "everyday-mug",
  "leather-daypack",
  "espresso-cups",
] as const;

export const seasonalCollection = {
  title: "Weekend Away",
  eyebrow: "Seasonal edit",
  description:
    "A daypack, a warm layer, and the small pieces that make a couple of days feel unhurried.",
  ctaText: "Shop the edit",
  ctaLink: "/categories/travel",
  image: "/banners/seasonal.jpg",
  productSlugs: [
    "leather-daypack",
    "field-jacket",
    "washed-ball-cap",
    "pocket-notebook",
  ] as const,
};

export const editorialStory = {
  eyebrow: "Slower days",
  title: "Made for slower days.",
  description:
    "A tote for the market, a scoop for the potting bench, and a jacket for the walk between. These are the pieces we reach for when the day moves outside.",
  ctaText: "Shop outdoors",
  ctaLink: "/categories/outdoors",
  image: "/banners/editorial-1.jpg",
  secondaryImage: "/banners/editorial-2.jpg",
  featuredSlug: "canvas-market-tote",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: `Free shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)}+`,
  description: "Standard delivery in 3–5 business days, on us when you spend seventy-five or more.",
  buttonText: "Shop all",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "Made for slower days.",
  description:
    "NORTH FORK gathers useful things for home, outdoors, and the weekend — objects with a plain kind of quality, meant to be lived with rather than displayed.",
  checklist: [
    "A considered catalog, not a marketplace of everything",
    "Pieces chosen for everyday utility",
    "Home, outdoors, travel, and gifts in one place",
    "Quiet design that holds up over time",
  ],
  buttonText: "Our approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured",
  description: "A few things we keep returning to.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-living",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-living" },
  { label: "Outdoors", slug: "outdoors" },
  { label: "Travel", slug: "travel" },
  { label: "Apparel", slug: "apparel" },
];

export const newsletter = {
  title: "Come along.",
  description: "New pieces and quiet notes, sent only now and then.",
  placeholder: "Your email",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
