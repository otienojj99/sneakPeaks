// import React from "react";
import ProductGrid from "../Products/ProductGrid";
import type {
  GridColumns,
  MobileGridColumns,
} from "../../ProductToolbar/GridSwitcher";

interface Props {
  products: any[];
  isLoading: boolean;
  /** Optional mobile trigger for the sidebar drawer — purely structural, styling only. */
  onOpenMobileSidebar?: () => void;
  columns: GridColumns;
  mobileColumns: MobileGridColumns;
}

const ProductSection = ({
  products,
  isLoading,
  onOpenMobileSidebar,
  columns,
  mobileColumns,
}: Props) => {
  return (
    <section className="flex-1 min-w-0 flex flex-col gap-8 m-0 px-1 sm:m-4 sm:px-6 lg:px-2">
      {/* Mobile-only trigger for the sidebar drawer — remove/replace once
          your real toolbar (with its own Filter button) is wired in. */}
      <button
        onClick={onOpenMobileSidebar}
        className="lg:hidden self-start rounded-full border border-[#E4E0D8] px-4 py-2.5 text-sm font-medium text-[#14151A] bg-[#F5F3EE]"
      >
        Categories & Filters
      </button>

      <ProductGrid
        products={products}
        columns={columns}
        mobileColumns={mobileColumns}
        isLoading={isLoading}
      />
    </section>
  );
};

export default ProductSection;
