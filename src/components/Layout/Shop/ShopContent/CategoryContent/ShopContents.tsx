import ShopSidebar from "../ShopSidebar";
import SidebarFilters from "./SidebarFilters";
import type {
  Category,
  ColorOption,
  SizeOption,
  SidebarFilterChange,
} from "../../../../../types/category.types";

interface ShopContentsProps {
  mobileOpen: boolean;
  onMobileClose: () => void;

  categories: Category[];
  categoriesLoading?: boolean;
  selectedCategoryId?: number;
  onSelectCategory: (id: number | undefined) => void;

  colors?: ColorOption[];
  sizes?: SizeOption[];
  priceBounds?: { min: number; max: number };
  onFilterChange?: (filters: SidebarFilterChange) => void;
}

const ShopContents = ({
  mobileOpen,
  onMobileClose,
  categories,
  categoriesLoading = false,
  selectedCategoryId,
  onSelectCategory,
  colors,
  sizes,
  priceBounds = { min: 2500, max: 15000 },
  onFilterChange,
}: ShopContentsProps) => {
  return (
    <ShopSidebar mobileOpen={mobileOpen} onMobileClose={onMobileClose}>
      {categoriesLoading && categories.length === 0 ? (
        <div className="p-4 text-sm text-gray-400">Loading categories…</div>
      ) : (
        <SidebarFilters
          categories={categories}
          colors={colors && colors.length ? colors : []}
          sizes={sizes && sizes.length ? sizes : []}
          priceBounds={priceBounds}
          currency="KSh"
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={onSelectCategory}
          onChange={onFilterChange}
        />
      )}
    </ShopSidebar>
  );
};

export default ShopContents;
