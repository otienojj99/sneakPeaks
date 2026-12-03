// components/Home/deals/dealPresentation.ts

// import type { DiscountType } from "../../types/product.types";
import type { Discount } from "../../types/product.types";

export type DealKind = "discount" | "bogo" | "bundle";

export interface DealPresentation {
  kind: DealKind;
  accent: string;
  rotation: number;
  colors: string[];
  featured: boolean;
  /** e.g. "20% OFF" or "Buy 1 Get 1 Free" or "Bundle Deal" */
  label: string;
  /** e.g. "2.1K Sold" — derived, not from API */
  socialProof?: string;
  /** For bundles, the free product's display name */
  bundleLabel?: string;
}

// ─── Derive deal kind ─────────────────────────────────────
export const getDealKind = (d: Discount): DealKind => {
  if (d.type === "buy_x_get_y") {
    return d.free_product_id ? "bundle" : "bogo";
  }
  return "discount";
};

// ─── Build the badge label ────────────────────────────────
const buildLabel = (d: Discount, kind: DealKind): string => {
  if (kind === "bundle") {
    return "Bundle Deal";
  }
  if (kind === "bogo") {
    const buy = d.buy_quantity ?? 1;
    const get = d.get_quantity ?? 1;
    return `Buy ${buy} Get ${get} Free`;
  }
  if (d.type === "percentage") return `${d.value}% OFF`;
  if (d.type === "fixed_amount") return `KES ${d.value} OFF`;
  if (d.type === "fixed_price") return "Fixed Price";
  if (d.type === "free_shipping") return "Free Shipping";
  return "Deal";
};

// ─── Deterministic fallback generator ─────────────────────
const ACCENTS = ["#CFFF04", "#FF4526", "#8B8681", "#14151A"];
const COLOR_SETS: string[][] = [
  ["#14151A", "#F5F3EE", "#CFFF04"],
  ["#F5F3EE", "#8B8681"],
  ["#CFFF04", "#14151A"],
  ["#F5F3EE", "#FF4526"],
];

const hashString = (s: string): number => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return Math.abs(h);
};

const generate = (seed: string) => {
  const h = hashString(seed);
  return {
    accent: ACCENTS[h % ACCENTS.length],
    rotation: (h % 13) - 6,
    colors: COLOR_SETS[h % COLOR_SETS.length],
  };
};

// ─── Manual overrides by discount code or name ────────────
const overrides: Record<string, Partial<DealPresentation>> = {
  // "SUMMER20": { accent: "#CFFF04", featured: true },
};

// ─── Main resolver ────────────────────────────────────────
export const getDealPresentation = (discount: Discount): DealPresentation => {
  const seed = discount.code ?? discount.name ?? String(discount.id);
  const base = generate(seed);
  const kind = getDealKind(discount);
  const override = overrides[discount.code ?? ""] ?? {};

  return {
    kind,
    accent: base.accent,
    rotation: base.rotation,
    colors: base.colors,
    featured: discount.priority >= 5,
    label: buildLabel(discount, kind),
    bundleLabel:
      kind === "bundle" && discount.free_product
        ? `+ Free ${discount.free_product.name}`
        : undefined,
    ...override,
  };
};