// components/Home/products/productPresentation.ts

export interface ProductPresentation {
  /** Accent color used by the placeholder illustration + gradient */
  accent: string;
  /** Rotation of the placeholder image in degrees */
  rotation: number;
  /** Hex colors shown as swatch dots on the card */
  colors: string[];
  /** Fallback rating (not in API yet) */
  rating: number;
  /** Fallback review count (not in API yet) */
  reviewCount: number;
  /** Extra badges not derivable from API flags (e.g. "BEST SELLER") */
  extraBadges?: string[];
}

/**
 * Manual presentation overrides keyed by product slug.
 * Add entries here for hero/featured products you want to style by hand.
 */
const presentationOverrides: Record<string, Partial<ProductPresentation>> = {
  "aero-runner-3": {
    accent: "#CFFF04",
    rotation: -6,
    colors: ["#14151A", "#F5F3EE", "#CFFF04"],
    rating: 4.9,
    reviewCount: 214,
    extraBadges: ["BEST SELLER"],
  },
  "court-glide-pro": {
    accent: "#8B8681",
    rotation: 5,
    colors: ["#F5F3EE", "#8B8681"],
    rating: 4.8,
    reviewCount: 156,
    extraBadges: ["TRENDING"],
  },
  "trail-apex": {
    accent: "#FF4526",
    rotation: -4,
    colors: ["#14151A", "#8B8681"],
    rating: 4.7,
    reviewCount: 98,
    extraBadges: ["LIMITED"],
  },
};

// ─── Deterministic fallback generator ─────────────────────────

const ACCENTS = ["#CFFF04", "#FF4526", "#8B8681", "#14151A"];
const COLOR_SETS: string[][] = [
  ["#14151A", "#F5F3EE", "#CFFF04"],
  ["#F5F3EE", "#8B8681"],
  ["#CFFF04", "#14151A"],
  ["#F5F3EE", "#FF4526"],
];

/** Stable string hash → integer */
const hashString = (str: string): number => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
};

/** Build a consistent presentation from a slug */
const generatePresentation = (slug: string): ProductPresentation => {
  const h = hashString(slug);
  return {
    accent: ACCENTS[h % ACCENTS.length],
    rotation: ((h % 13) - 6),             // -6 .. +6
    colors: COLOR_SETS[h % COLOR_SETS.length],
    rating: 4.5 + ((h % 5) / 10),         // 4.5 .. 4.9
    reviewCount: 50 + (h % 250),          // 50 .. 299
  };
};

/**
 * Resolve presentation for a product.
 * Priority: manual override → deterministic generator.
 */
export const getProductPresentation = (slug: string): ProductPresentation => {
  const base = generatePresentation(slug);
  const override = presentationOverrides[slug];
  return override ? { ...base, ...override } : base;
};