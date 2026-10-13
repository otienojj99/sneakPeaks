// components/Home/categories/categoryData.ts

export type CategorySize = "large" | "medium";

export interface CategoryPresentation {
  accent: string;
  size: CategorySize;
}

/**
 * Presentation hints keyed by category slug.
 * - `accent` drives the gradient tint
 * - `size` drives the card height
 * These are NOT data — they're layout/styling choices.
 * Add a new entry here when a new top-level category is added.
 */
export const categoryPresentation: Record<string, CategoryPresentation> = {
  men:      { accent: "#CFFF04", size: "large"  },
  women:    { accent: "#FF4526", size: "medium" },
  kids:     { accent: "#8B8681", size: "large"  },
  sports:   { accent: "#CFFF04", size: "medium" },
  casual:   { accent: "#FF4526", size: "large"  },
  formal:   { accent: "#8B8681", size: "medium" },
};

/** Fallback for categories not in the map */
export const defaultPresentation: CategoryPresentation = {
  accent: "#8B8681",
  size: "medium",
};

/**
 * Resolve the presentation for a category — falls back gracefully.
 */
export const getCategoryPresentation = (slug: string): CategoryPresentation =>
  categoryPresentation[slug] ?? defaultPresentation;