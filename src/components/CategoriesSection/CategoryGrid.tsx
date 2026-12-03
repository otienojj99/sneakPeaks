import CategoryCard from "./CategoryCard";
import type { Category } from "../../types/category.types";

interface CategoryGridProps {
  categoryTree: Category[];
  isLoading?: boolean;
}

const CategoryGrid = ({
  categoryTree = [],
  isLoading = false,
}: CategoryGridProps) => {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      role={isLoading ? "status" : undefined}
      aria-label={isLoading ? "Loading categories" : undefined}
    >
      {isLoading ? (
        Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className={`relative animate-pulse overflow-hidden rounded-[32px] bg-gray-200 ${
              index % 3 === 0
                ? "h-[420px] sm:h-[480px]"
                : "h-[340px] sm:h-[380px]"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-gray-400/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 space-y-3 p-6 sm:p-8">
              <div className="h-8 w-1/2 rounded bg-gray-300" />
              <div className="h-4 w-3/4 rounded bg-gray-300" />
            </div>
          </div>
        ))
      ) : (
        categoryTree.map((category, index) => (
          <CategoryCard key={category.id} data={category} index={index} />
        ))
      )}
    </div>
  );
};

export default CategoryGrid;
