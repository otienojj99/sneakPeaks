import React, { useEffect } from "react";
import { useCategory } from "../../hooks/useCategories";
import CategoryCard from "./CategoryCard";

import LoadingSpinner from "../../components/common/LoadingSpinner";

const CategoryGrid = () => {
  const { categoryTree, fetchTree, isLoading } = useCategory();

  useEffect(() => {
    fetchTree();
  }, [fetchTree]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        categoryTree.map((category, index) => (
          <CategoryCard key={category.id} data={category} index={index} />
        ))
      )}
    </div>
  );
};

export default CategoryGrid;
