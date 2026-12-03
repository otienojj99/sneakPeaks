import React, { useState } from "react";
import ProductBackground from "./ProductBackground";
import BestSellersHeader from "./BestSellersHeader";
import ProductGrid from "./ProductGrid";
import { useCollection } from "../../hooks/collections/useCollection";
import ProductQuickView from "./ProductQuickView";
// import type { BestSellerData } from "./productData";
import type { Product } from "../../types/product.types";

const BestSellersSection: React.FC = () => {
  const { products, isLoading, error } = useCollection("best-sellers", 8);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  if (isLoading) {
    return (
      <section
        className="relative w-full overflow-hidden py-24 sm:py-28"
        role="status"
        aria-label="Loading best sellers"
      >
        <ProductBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <BestSellersHeader />
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 lg:gap-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="mb-6 lg:mb-8 break-inside-avoid overflow-hidden rounded-[28px] border border-[#E4E0D8] animate-pulse bg-gray-100"
              >
                <div className="aspect-[4/5] w-full bg-gray-300" />
                <div className="space-y-3 p-6 sm:p-7">
                  <div className="h-3 w-1/3 rounded bg-gray-300" />
                  <div className="h-5 w-3/4 rounded bg-gray-300" />
                  <div className="h-4 w-1/2 rounded bg-gray-300" />
                  <div className="h-5 w-1/3 rounded bg-gray-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      console.error(`Error fetching best-sellers:`, error),
      (
        <div className="py-24 text-center text-red-500">
          Error loading best-sellers: {error}
        </div>
      )
    );
  }

  if (products.length === 0) {
    return null; // or a friendly empty state
  }

  return (
    <section className="relative w-full overflow-hidden py-24 sm:py-28">
      <ProductBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <BestSellersHeader />
        <ProductGrid products={products} onQuickView={setQuickViewProduct} />
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        index={0} // or omit entirely
      />
    </section>
  );
};

export default BestSellersSection;
