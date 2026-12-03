// import React from "react";
import type { Product } from "../../types/product.types";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  onQuickView: (product: Product) => void;
}

const ProductGrid = ({ products, onQuickView }: Props) => {
  if (products.length === 0) return null;

  return (
    <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 lg:gap-8">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
