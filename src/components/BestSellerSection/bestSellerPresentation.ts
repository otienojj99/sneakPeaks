// components/Home/bestSellers/bestSellerPresentation.ts

// import type { Product } from "../../types/product.types";

export type BadgeType =
  | "Best Seller"
  | "Customer Favorite"
  | "Trending"
  | "Most Loved"
  | "Top Rated";

export interface BestSellerPresentation {
  accent: string;
  rotation: number;
  colors: string[];
  /** Fixed badge — usually derived by position, but can be overridden */
  badge?: BadgeType;
  /** Extra ribbon like "Most Popular" on the #1 item */
  ribbon?: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
}

// ─── Manual overrides by slug ─────────────────────────────
const overrides: Record<string, Partial<BestSellerPresentation>> = {
  "aero-runner-3": {
    accent: "#CFFF04",
    rotation: -4,
    colors: ["#14151A", "#F5F3EE", "#CFFF04"],
    rating: 4.9,
    reviewCount: 1284,
    featured: true,
    ribbon: "Most Popular",
  },
  // ... add more as needed
};

// ─── Fallback generator ───────────────────────────────────
const ACCENTS = ["#CFFF04", "#FF4526", "#8B8681", "#14151A"];
const COLOR_SETS: string[][] = [
  ["#14151A", "#F5F3EE", "#CFFF04"],
  ["#F5F3EE", "#8B8681"],
  ["#CFFF04", "#14151A"],
  ["#F5F3EE", "#FF4526"],
];

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h);
};

const generate = (slug: string): BestSellerPresentation => {
  const h = hash(slug);
  return {
    accent: ACCENTS[h % ACCENTS.length],
    rotation: (h % 13) - 6,
    colors: COLOR_SETS[h % COLOR_SETS.length],
    rating: 4.5 + (h % 5) / 10,
    reviewCount: 400 + (h % 1200),
  };
};

export const getBestSellerPresentation = (slug: string): BestSellerPresentation => {
  const base = generate(slug);
  return overrides[slug] ? { ...base, ...overrides[slug] } : base;
};

// ─── Badge / ribbon derived from position ─────────────────
const BADGES_BY_POSITION: BadgeType[] = [
  "Best Seller",
  "Customer Favorite",
  "Top Rated",
  "Trending",
  "Most Loved",
];

export const getBadgeForPosition = (position: number): BadgeType =>
  BADGES_BY_POSITION[position] ?? "Trending";

// ─── Social proof derived from sales_count ────────────────
export const formatSocialProof = (salesCount: number): string => {
  if (salesCount >= 1000) return `${(salesCount / 1000).toFixed(1)}K Sold`;
  if (salesCount > 0) return `${salesCount} Sold`;
  return "New Arrival";
};