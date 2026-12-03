// import React from "react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
// import { discountPercent } from "./dealsData";
// import type { DealData } from "./dealsData";
import type { Discount } from "../../types/product.types";
import { getDealPresentation } from "./dealPresentation";
import DealImage from "./DealImage";
import DealBadge from "./DealBadge";
import DealPrice from "./DealPrice";
import DealActions from "./DealActions";
import DealCountdown from "./DealCountdown";
// import { pre } from "framer-motion/m";

interface Props {
  deal: Discount;
  index: number;
  onAction?: (deal: Discount) => void;
}

const DealCard = ({ deal, index, onAction }: Props) => {
  const [hovered, setHovered] = useState(false);

  const presentation = useMemo(() => getDealPresentation(deal), [deal]);

  const imageUrl = useMemo(() => {
    if (
      presentation.kind === "bundle" &&
      deal.free_product?.featured_image?.image_url
    ) {
      return deal.free_product.featured_image.image_url;
    }
    return deal.banner_image ?? null;
  }, [deal, presentation.kind]);

  const displayText = deal.display_text ?? presentation.label;

  // const {
  //   name,
  //   brand,
  //   price,
  //   wasPrice,
  //   colors,
  //   accent,
  //   rotation,
  //   socialProof,
  //   featured,
  //   endsAt,
  // } = deal;
  // const percent = discountPercent(price, wasPrice);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      role="group"
      // aria-label={`${deal.name} by ${displayText}, now $${price}, was $${wasPrice}, ${percent}% off`}
      aria-label={`${deal.name}, ${displayText}`}
      className={`relative rounded-[30px] border border-[#E4E0D8] p-6 flex flex-col outline-none ${
        presentation.featured ? "sm:col-span-2 sm:row-span-2" : ""
      }`}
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
        delay: Math.min(index, 4) * 0.1,
      }}
      animate={{
        y: hovered ? -8 : 0,
        boxShadow: hovered
          ? "0 28px 55px -18px rgba(20,21,26,0.22)"
          : "0 10px 26px -14px rgba(20,21,26,0.1)",
      }}
    >
      <DealBadge
        label={presentation.label}
        kind={presentation.kind}
        hovered={hovered}
      />

      <div
        className={`flex items-center justify-center ${presentation.featured ? "h-56 sm:h-72" : "h-40"}`}
      >
        <DealImage
          accent={presentation.accent}
          rotation={presentation.rotation}
          hovered={hovered}
          image={imageUrl}
          alt={deal.name}
        />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <p className="text-xs font-medium text-[#8B8681]">
          {presentation.kind}
        </p>
        <h3
          className={`font-display text-[#14151A] leading-tight ${presentation.featured ? "text-2xl sm:text-3xl" : "text-lg"}`}
        >
          {deal.name}
        </h3>

        {deal.description && (
          <p className="text-sm text-[#8B8681] line-clamp-2">
            {deal.description}
          </p>
        )}
        {/* Price — only meaningful for % / fixed discounts */}
        {presentation.kind === "discount" && deal.type !== "free_shipping" && (
          <DealPrice
            value={deal.value}
            formattedValue={deal.formatted_value}
            hovered={hovered}
          />
        )}

        {/* Bundle info */}
        {presentation.kind === "bundle" && presentation.bundleLabel && (
          <p className="text-sm font-semibold text-[#14151A]">
            {presentation.bundleLabel}
          </p>
        )}

        <div className="flex items-center gap-3 flex-wrap">
          {deal.display_text && (
            <span className="rounded-full bg-[#14151A]/5 px-2.5 py-1 text-[10px] font-medium text-[#8B8681]">
              {deal.display_text}
            </span>
          )}
          {presentation.featured && deal.ends_at && (
            <DealCountdown endsAt={deal.ends_at} />
          )}
        </div>

        {/* <div className="flex items-center gap-3 flex-wrap">
          {socialProof && (
            <span className="rounded-full bg-[#14151A]/5 px-2.5 py-1 text-[10px] font-medium text-[#8B8681]">
              {socialProof}
            </span>
          )}
          {featured && endsAt && <DealCountdown endsAt={endsAt} />}
        </div> */}

        <div className="flex gap-1.5 pt-1">
          {presentation.colors.map((c) => (
            <span
              key={c}
              className="w-3 h-3 rounded-full border border-[#E4E0D8]"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4">
        <DealActions
          revealed={hovered}
          label={presentation.kind === "bundle" ? "Shop Bundle" : "Shop Deal"}
          onClick={() => onAction?.(deal)}
        />
      </div>
    </motion.div>
  );
};

export default DealCard;
