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

  console.log("🎯 BestSellersSection render", {
    isLoading,
    error,
    productsCount: products.length,
    products,
  });

  if (isLoading) {
    return <div className="py-24">Loading...</div>;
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
