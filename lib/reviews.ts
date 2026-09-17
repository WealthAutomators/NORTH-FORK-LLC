import { ProductReview, RatingBreakdown } from "@/types";

const FIRST_NAMES = [
  "Claire", "James", "Elena", "Thomas", "Margaret", "Andrew", "Nina", "Robert",
  "Sophie", "Henry", "Lauren", "Daniel", "Rachel", "Mark", "Hannah", "Peter",
  "Olivia", "William", "Kate", "Edward", "Lucy", "Michael", "Anna", "George",
  "Isabel", "Charles", "Julia", "Benjamin", "Caroline", "Samuel",
];

const LAST_INITIALS = "ABCDEFGHJKLMNPRSTW";

const REVIEW_PHOTOS = Array.from({ length: 8 }, (_, i) => `/reviews/review-${i + 1}.jpg`);

const REVIEW_TITLES_5 = [
  "In daily rotation already",
  "Quietly excellent",
  "Better in the room than in photos",
  "Exactly as described",
  "A keeper",
  "Will order again",
  "Well made",
  "Just what we needed",
  "Feels considered",
  "Holds up",
  "Glad we found this",
  "Simple and right",
  "Worth having",
  "Settled in immediately",
  "No notes",
];

const REVIEW_TITLES_4 = [
  "Very good, one small note",
  "Solid overall",
  "Almost perfect",
  "Nice piece, slower shipping",
  "Slightly smaller than expected",
  "Happy with it",
  "Good everyday quality",
  "Would buy again",
];

const REVIEW_TITLES_3 = [
  "Fine, not remarkable",
  "Does the job",
  "Average",
  "Mixed",
  "Neither here nor there",
];

const BODIES_5 = [
  "Arrived well packed and looking as it should. The finish is honest, the weight feels right, and it has already joined the weekday routine.",
  "We compared a few similar pieces and this was the one that felt least fussy. Quality is better than the price suggests.",
  "Bought it as a gift and it was received without the usual polite hesitation — it looks like something you’d choose for yourself.",
  "Simple, sturdy, and easy to live with. No extra hardware or branding shouting from the shelf.",
  "Photographs undersell the texture. In person it has a quieter, more useful character.",
  "Third order from NORTH FORK. Consistent packing, no surprises, and the pieces actually get used.",
  "The stitching / glaze / grain (as relevant) is tidy. It does what it claims without ceremony.",
  "Sits well with the rest of the house. Not decorative for its own sake.",
  "Took it out the first weekend and it behaved. No snags, no cheap smell, no disappointment.",
  "Fast enough delivery, careful wrapping, and a product that matches the copy. That combination is rarer than it should be.",
  "Replaced something we’d been making do with. This is the better version: heavier, calmer, more durable.",
  "Would have been glad at full price. As it is, it feels like a fair exchange.",
];

const BODIES_4 = [
  "Pleased overall. Quality is good and it works as described. Shipping took an extra day, which is the only reason it isn’t five.",
  "A well-made piece. Directions could be clearer, but once in use it settled in.",
  "Looks slightly smaller in the room than it did on screen, but the material and finish are excellent.",
  "Arrived with a tiny mark that doesn’t affect use. Everything else is as it should be.",
  "Reliable and well priced. I would order again. Delivery was a little slower than the estimate.",
  "Nice object. Wish there were one more color, but the one we chose is wearing well.",
];

const BODIES_3 = [
  "Fine for the price. It works. Nothing about it particularly stays with you.",
  "Does what it should. I expected a bit more presence given the photos. Packing was careful.",
  "Serviceable. Not a miss, not a favorite. Might look again if a different finish appears.",
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function formatDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function generateReviewsForProduct(productId: string, productName: string): ProductReview[] {
  const seed = hashString(productId);
  const rand = seededRandom(seed);
  const count = 12 + Math.floor(rand() * 9);

  const reviews: ProductReview[] = [];

  const ratingDistribution: number[] = [];
  for (let i = 0; i < count; i++) {
    const r = rand();
    if (r < 0.62) ratingDistribution.push(5);
    else if (r < 0.85) ratingDistribution.push(4);
    else if (r < 0.95) ratingDistribution.push(3);
    else if (r < 0.98) ratingDistribution.push(2);
    else ratingDistribution.push(1);
  }

  ratingDistribution.sort((a, b) => b - a);

  for (let i = 0; i < count; i++) {
    const rating = ratingDistribution[i];
    const firstName = pick(FIRST_NAMES, rand);
    const lastInitial = LAST_INITIALS[Math.floor(rand() * LAST_INITIALS.length)];

    let title: string;
    let body: string;

    if (rating >= 5) {
      title = pick(REVIEW_TITLES_5, rand);
      body = pick(BODIES_5, rand);
    } else if (rating >= 4) {
      title = pick(REVIEW_TITLES_4, rand);
      body = pick(BODIES_4, rand);
    } else {
      title = pick(REVIEW_TITLES_3, rand);
      body = pick(BODIES_3, rand);
    }

    if (i === 0) {
      body = `The ${productName.toLowerCase()} has been in use since it arrived. ${body}`;
    }

    const daysAgo = Math.floor(rand() * 365) + 1;
    const hasImage = rating >= 4 && rand() > 0.75;

    reviews.push({
      id: `${productId}-review-${i}`,
      productId,
      name: `${firstName} ${lastInitial}.`,
      rating,
      title,
      body,
      date: formatDate(daysAgo),
      verified: rand() > 0.15,
      helpful: Math.floor(rand() * 48),
      image: hasImage ? REVIEW_PHOTOS[Math.floor(rand() * REVIEW_PHOTOS.length)] : undefined,
    });
  }

  return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getRatingBreakdown(reviews: ProductReview[]): RatingBreakdown {
  const breakdown: RatingBreakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const key = r.rating as keyof RatingBreakdown;
    if (key >= 1 && key <= 5) breakdown[key]++;
  });
  return breakdown;
}

export function getAverageRating(reviews: ProductReview[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function getReviewCount(reviews: ProductReview[]): number {
  return reviews.length;
}
