import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { getProductPresentation } from "./productData";
import ProductImage from "./ProductImage";
import ProductBadges from "./ProductBadges";
import ProductRating from "./ProductRating";
import type { Product } from "../../types/product.types";
import ProductPrice from "./ProductPrice";
import ProductActions from "./ProductActions";

interface Props {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, index, onQuickView }) => {
  const [hovered, setHovered] = useState(false);
  const presentation = useMemo(
    () => getProductPresentation(product.slug),
    [product.slug],
  );
  const { accent, rotation, colors, rating, reviewCount, extraBadges } =
    presentation;

  // ─── Real data from API ─────────────────────────────────
  const name = product.name;
  const brand = product.brand?.name ?? "—";
  const price = Number(product.selling_price);
  const wasPrice = product.compare_price
    ? Number(product.compare_price)
    : undefined;

  const badges = useMemo(() => {
    const badgeList: string[] = [];
    if (product.is_new) badgeList.push("New");
    if (product.is_featured) badgeList.push("Featured");
    if (product.is_on_sale) badgeList.push("Sale");
    if (extraBadges) badgeList.push(...extraBadges);
    return badgeList;
  }, [product.is_new, product.is_featured, product.is_on_sale, extraBadges]);

  // `featured` layout boost
  const featured = product.is_featured;
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      role="group"
      aria-label={`${name} by ${brand}, KSh ${price.toLocaleString("en-KE")}`}
      className={`relative shrink-0 snap-center overflow-hidden rounded-[32px] border border-[#E4E0D8] flex flex-col outline-none ${
        featured ? "w-[300px] sm:w-[340px]" : "w-[260px] sm:w-[290px]"
      }`}
      style={{
        background:
          "linear-gradient(160deg, rgba(255,255,255,0.9) 0%, rgba(245,243,238,0.7) 100%)",
      }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: index * 0.12,
      }}
      animate={{
        y: hovered ? -10 : 0,
        boxShadow: hovered
          ? "0 32px 60px -18px rgba(20,21,26,0.25)"
          : "0 12px 30px -16px rgba(20,21,26,0.12)",
      }}
    >
      <ProductBadges badges={badges} hovered={hovered} />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[32px] bg-white">
        <ProductImage
          accent={accent}
          rotation={rotation}
          hovered={hovered}
          fit="contain"
          image={
            product.featured_image?.image_url ??
            product.gallery_images?.[0]?.image_url ??
            null
          }
          alt={name}
        />
      </div>

      <div className="flex flex-col gap-2 p-6 sm:p-7">
        <p className="text-xs font-medium tracking-wide text-[#8B8681]">
          {brand}
        </p>
        <h3 className="font-display text-xl sm:text-2xl text-[#14151A] leading-tight">
          {name}
        </h3>
        <ProductRating rating={rating} reviewCount={reviewCount} />
        <ProductPrice price={price} wasPrice={wasPrice} hovered={hovered} />

        <div className="flex gap-1.5 pt-1">
          {colors.map((c) => (
            <span
              key={c}
              className="w-3.5 h-3.5 rounded-full border border-[#E4E0D8]"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>
      <div className="mt-5 px-6 pb-6 sm:px-7 sm:pb-7">
        <ProductActions
          onQuickView={() => onQuickView(product)}
          revealed={hovered}
        />
      </div>
    </motion.div>
  );
};

export default ProductCard;
