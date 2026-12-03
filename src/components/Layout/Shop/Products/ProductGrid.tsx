// import React from "react";
import { useState } from "react";
import { LayoutGroup } from "framer-motion";
import type { Product } from "../../../../types/product.types";
import type {
  GridColumns,
  MobileGridColumns,
} from "../../ProductToolbar/GridSwitcher";
import ProductCard from "./ProductCard";
import ProductQuickView from "./ProductQuickView";
import { useCartStore } from "../../Shop/store/cart/cartStore";

interface Props {
  products: Product[];
  isLoading?: boolean;
  /** Column count, controlled by ProductToolbar's GridSwitcher (2 | 3 | 4). */
  columns?: GridColumns;
  mobileColumns?: MobileGridColumns;
  onAddToCart?: (
    product: Product,
    quantity?: number,
    color?: string,
    size?: string,
  ) => void;
  basePath?: string;
}

const colClass: Record<GridColumns, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-3 lg:grid-cols-4",
};

const mobileColClass: Record<MobileGridColumns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 min-[380px]:grid-cols-2",
};

const ProductGrid = ({
  products = [],
  isLoading = false,
  columns = 2,
  mobileColumns = 2,
  onAddToCart,
  basePath = "/shop",
}: Props) => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  

  

  const addItem = useCartStore((state) => state.addItem);

  return (
    <LayoutGroup>
      <div
        className={`grid ${mobileColClass[mobileColumns]} ${colClass[columns]} gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-8`}
        role={isLoading ? "status" : undefined}
        aria-label={isLoading ? "Loading products" : undefined}
      >
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                aria-hidden="true"
                className="w-full animate-pulse overflow-hidden rounded-[28px] bg-[#F5F3EE]"
              >
                <div className="aspect-[4/5] w-full bg-gray-300" />
                <div className="space-y-2 p-4">
                  <div className="h-3 w-1/3 rounded bg-gray-300" />
                  <div className="h-4 w-3/4 rounded bg-gray-300" />
                  <div className="h-4 w-1/2 rounded bg-gray-300" />
                </div>
              </div>
            ))
          : (products || []).map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                basePath={basePath}
                onAddToCart={(product) => addItem(product, 1)}
                onQuickView={setQuickViewProduct}
              />
            ))}
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty, color, size) => {
          addItem(p, qty, color, size);
          setQuickViewProduct(null);
        }}
        basePath={basePath}
      />
    </LayoutGroup>
  );
};

export default ProductGrid;
