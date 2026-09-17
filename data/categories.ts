import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home-living",
    name: "Home & Living",
    image: "/categories/home-living.jpg",
    description: "Tabletop, textiles, lighting, and quiet pieces for the house.",
    productCount: 10,
  },
  {
    id: "2",
    slug: "outdoors",
    name: "Outdoors",
    image: "/categories/outdoors.jpg",
    description: "Garden tools, planters, and a tote for slower days outside.",
    productCount: 4,
  },
  {
    id: "3",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Daypacks, a slim wallet, and a notebook for the weekend away.",
    productCount: 4,
  },
  {
    id: "4",
    slug: "apparel",
    name: "Apparel",
    image: "/categories/apparel.jpg",
    description: "Easy layers, hats, and everyday clothing with lasting shape.",
    productCount: 5,
  },
  {
    id: "5",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Useful, well-made objects that are easy to wrap and glad to receive.",
    productCount: 3,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
