import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Product } from "../../types/product.types";
import {
  getBestSellerPresentation,
  getBadgeForPosition,
  formatSocialProof,
  type BestSellerPresentation,
} from "./bestSellerPresentation";
import ProductImage from "./ProductImage";
import ProductRating from "./ProductRating";
import ProductBadge from "./ProductBadge";

// ─── Props ────────────────────────────────────────────────
interface Props {
  product: Product | null;
  onClose: () => void;
  index?: number;
}

// ─── Inner content — receives non-null data ───────────────
interface ContentProps {
  product: Product;
  presentedData: BestSellerPresentation;
  index: number;
  onClose: () => void;
}

const QuickViewContent: React.FC<ContentProps> = ({
  product,
  presentedData,
  index,
  onClose,
}) => {
  // ✅ TS knows `product` and `presentedData` are never null here
  const imageUrl =
    product.featured_image?.image_url ??
    product.gallery_images?.[0]?.image_url ??
    null;

  const badge = presentedData.badge ?? getBadgeForPosition(index);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-[#14151A]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        className="relative z-10 w-full max-w-2xl rounded-[32px] bg-[#F5F3EE] p-8 sm:p-10 grid sm:grid-cols-2 gap-8 items-center"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center border border-[#E4E0D8] hover:bg-[#14151A] hover:text-[#F5F3EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A]"
        >
          <X size={16} />
        </button>

        {/* ─── Image ─────────────────────────────────────── */}
        <div className="flex justify-center">
          <ProductImage
            accent={presentedData.accent}
            rotation={presentedData.rotation}
            hovered={false}
            ribbon={presentedData.ribbon}
            image={imageUrl}
            alt={product.name}
          />
        </div>

        {/* ─── Info ──────────────────────────────────────── */}
        <div>
          <ProductBadge badge={badge} hovered={false} />

          <p className="mt-3 text-xs font-medium tracking-wide text-[#8B8681]">
            {product.brand?.name ?? "—"}
          </p>

          <h3 className="mt-1 font-display text-3xl text-[#14151A]">
            {product.name}
          </h3>

          <div className="mt-3">
            <ProductRating
              rating={presentedData.rating}
              reviewCount={presentedData.reviewCount}
              hovered={false}
            />
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-xl font-bold text-[#14151A]">
              KSh {Number(product.selling_price).toLocaleString("en-KE")}
            </span>
            {product.compare_price && (
              <span className="text-sm text-[#8B8681] line-through">
                KSh {Number(product.compare_price).toLocaleString("en-KE")}
              </span>
            )}
          </div>

          <p className="mt-2 text-xs font-medium text-[#8B8681]">
            {formatSocialProof(product.sales_count)}
          </p>

          {product.short_description && (
            <p className="mt-3 text-sm text-[#8B8681] leading-relaxed">
              {product.short_description}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Outer wrapper ────────────────────────────────────────
const ProductQuickView: React.FC<Props> = ({ product, onClose, index = 0 }) => {
  const presentedData = useMemo(
    () => (product ? getBestSellerPresentation(product.slug) : null),
    [product?.slug],
  );

  return (
    <AnimatePresence>
      {product && presentedData && (
        <QuickViewContent
          product={product}
          presentedData={presentedData}
          index={index}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
};

export default ProductQuickView;
