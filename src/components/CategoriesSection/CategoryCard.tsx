// import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { getCategoryPresentation, type CategorySize } from "./categoryData";
import type { Category } from "../../types/category.types";
import CategoryImage from "./CategoryImage";
import CategoryOverlay from "./CategoryOverlay";
import CategoryButton from "./CategoryButton";
// import { useCategory } from "../../hooks/useCategories";
interface Props {
  data: Category;
  index: number;
}

const heightClass: Record<CategorySize, string> = {
  large: "h-[420px] sm:h-[480px]",
  medium: "h-[340px] sm:h-[380px]",
};

const CategoryCard = ({ data, index }: Props) => {
  const [hovered, setHovered] = useState(false);

  // take real data from the API but things like accent, size and subtitle are not part of the API response, so we will use the mock data for now
  const { name, slug, description, image } = data;

  const { size, accent } = getCategoryPresentation(slug);

  const subtitle = description?.trim() || "Explore the collection";

  return (
    <motion.a
      href={`/shop?category=${slug}`}
      aria-label={`Shop the ${name} collection — ${subtitle}`}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative block overflow-hidden rounded-[32px] ${heightClass[size]} focus:outline-none`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        type: "spring",
        stiffness: 110,
        damping: 16,
        delay: 0.1 + index * 0.1,
      }}
      animate={{
        y: hovered ? -8 : 0,
        boxShadow: hovered
          ? "0 32px 60px -16px rgba(20,21,26,0.35)"
          : "0 12px 30px -14px rgba(20,21,26,0.15)",
      }}
    >
      <CategoryImage
        accent={accent}
        image={data.image}
        hovered={hovered}
        alt={data.name}
      />
      <CategoryOverlay cname={name} subtitle={subtitle} hovered={hovered} />
      <CategoryButton hovered={hovered} label={name} />
    </motion.a>
  );
};

export default CategoryCard;
