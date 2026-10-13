import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductBackground from "./ProductBackground";
import NewArrivalsHeader from "./NewArrivalsHeader";
import ProductCarousel from "./ProductCarousel";
import ProductQuickView from "./ProductQuickView";
import { useProducts } from "../../hooks/products/useProducts";
import type { Product } from "../../types/product.types";

const NewArrivalsSection = () => {
  const { products, loading } = useProducts({
    is_new: true,
    per_page: 8,
    sort_by: "created_at",
    sort_dir: "desc",
  });

  // ✅ 1. All hooks at the top — before any early return
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  // ✅ 2. Early return AFTER hooks
  if (loading) {
    return (
      <div className="relative w-full overflow-hidden py-24 sm:py-28">
        <ProductBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <NewArrivalsHeader />
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="shrink-0 snap-center rounded-[32px] border border-[#E4E0D8] p-6 sm:p-7 flex flex-col outline-none w-[260px] sm:w-[290px] animate-pulse bg-gray-100"
              >
                <div className="w-full h-[200px] bg-gray-300 rounded-lg mb-4" />
                <div className="w-3/4 h-6 bg-gray-300 rounded mb-2" />
                <div className="w-1/2 h-6 bg-gray-300 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ✅ 3. Empty state (optional but recommended)
  if (products.length === 0) {
    return (
      <motion.section
        className="relative w-full overflow-hidden py-24 sm:py-28"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <ProductBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <NewArrivalsHeader />
          <p className="text-center text-sm text-[#8B8681] mt-8">
            No new arrivals right now — check back soon.
          </p>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      className="relative w-full overflow-hidden py-24 sm:py-28"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <ProductBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <NewArrivalsHeader />
        <ProductCarousel
          products={products}
          onQuickView={setQuickViewProduct}
        />
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </motion.section>
  );
};

export default NewArrivalsSection;
