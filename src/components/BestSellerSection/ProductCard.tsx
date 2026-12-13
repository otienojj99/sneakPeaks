// import React from "react";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
// import type { BestSellerData } from "./productData";
import type { Product } from "../../types/product.types";
import {
  getBestSellerPresentation,
  getBadgeForPosition,
  formatSocialProof,
} from "./bestSellerPresentation";
import ProductImage from "./ProductImage";
import ProductBadge from "./ProductBadge";
import ProductRating from "./ProductRating";
import ProductActions from "./ProductActions";

interface Props {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
}

const ProductCard = ({ product, index, onQuickView }: Props) => {
  const [hovered, setHovered] = useState(false);

  const presentedData = useMemo(
    () => getBestSellerPresentation(product.slug),
    [product.slug],
  );

  const { accent, rotation, colors, rating, reviewCount, ribbon } =
    presentedData;

  // ─── Real API fields ────────────────────────────────────
  const name = product.name;
  const brand = product.brand?.name ?? "—";
  const price = Number(product.selling_price);
  const wasPrice = product.compare_price
    ? Number(product.compare_price)
    : undefined;

  // ─── Badge derived from position (since endpoint is sorted) ─
  const badge = presentedData.badge ?? getBadgeForPosition(index);

  // ─── Social proof derived from sales_count ───────────────
  const socialProof = formatSocialProof(product.sales_count);

  // ─── Image ───────────────────────────────────────────────
  const imageUrl =
    product.featured_image?.image_url ??
    product.gallery_images?.[0]?.image_url ??
    null;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      role="group"
      aria-label={`${name} by ${brand}, KSh ${price.toLocaleString(
        "en-KE",
      )}, ${badge}`}
      className="mb-6 lg:mb-8 break-inside-avoid overflow-hidden rounded-[28px] border border-[#E4E0D8] flex flex-col outline-none"
      style={{
        background:
          "linear-gradient(160deg, rgba(255,255,255,0.9) 0%, rgba(245,243,238,0.7) 100%)",
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: index * 0.08,
      }}
      animate={{
        y: hovered ? -8 : 0,
        boxShadow: hovered
          ? "0 28px 55px -18px rgba(20,21,26,0.22)"
          : "0 10px 26px -14px rgba(20,21,26,0.1)",
      }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[28px] bg-white">
        <div className="absolute left-5 top-5 z-10">
          <ProductBadge badge={badge} hovered={hovered} />
        </div>
        <ProductImage
          accent={accent}
          rotation={rotation}
          hovered={hovered}
          ribbon={ribbon}
          image={imageUrl}
          alt={name}
          fit="contain"
        />
      </div>

      <div className="flex flex-col gap-2 p-6 sm:p-7">
        <p className="text-xs font-medium text-[#8B8681]">{brand}</p>
        <h3 className="font-display text-lg sm:text-xl text-[#14151A] leading-tight">
          {name}
        </h3>
        <ProductRating
          rating={rating}
          reviewCount={reviewCount}
          hovered={hovered}
        />

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#14151A]">
            KSh {price.toLocaleString("en-KE")}
          </span>
          {wasPrice && (
            <span className="text-xs text-[#8B8681] line-through">
              KSh {wasPrice.toLocaleString("en-KE")}
            </span>
          )}
        </div>

        <p className="text-xs font-semibold text-[#8B8681]">{socialProof}</p>

        <div className="flex gap-1.5 pt-1">
          {colors.map((c) => (
            <span
              key={c}
              className="w-3 h-3 rounded-full border border-[#E4E0D8]"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 px-6 pb-6 sm:px-7 sm:pb-7">
        <ProductActions
          revealed={hovered}
          onQuickView={() => onQuickView(product)}
        />
      </div>
    </motion.div>
  );
};

export default ProductCard;
