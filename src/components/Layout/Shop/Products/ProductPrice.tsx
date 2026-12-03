// import React from "react";
// import type { Product } from "./types";
import type { Product } from "../../../../types/product.types";

interface Props {
  product: Product;
}

const ProductPrice = ({ product }: Props) => {
  const showCompare =
    !!product.compare_price && product.compare_price > product.selling_price;

  return (
    <div className="flex items-baseline gap-2 justfy-center">
      <span className="text-base font-bold text-[#14151A]">
        Ksh {Number(product.selling_price).toLocaleString("en-KE")}
      </span>
      {showCompare && (
        <span className="text-xs text-[#8B8681] line-through">
          Ksh {Number(product.compare_price).toLocaleString("en-KE")}
        </span>
      )}
    </div>
  );
};

export default ProductPrice;
