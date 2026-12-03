import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { Category } from "../../../../../types/category.types";

interface RowProps {
  category: Category;
  depth: number;
  selectedCategoryId?: number;
  onSelect: (id: number) => void;
}

function CategoryRow({
  category,
  depth,
  selectedCategoryId,
  onSelect,
}: RowProps) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!category.children && category.children.length > 0;
  const isSelected = category.id === selectedCategoryId;

  // 👇 Clicking the label selects the category (even for parents)
  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(category.id);
  };

  // 👇 Clicking the chevron toggles expansion (without selecting)
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((v) => !v);
  };

  return (
    <div>
      <div
        className="group w-full flex items-center justify-between gap-2 py-2 rounded-lg transition-colors hover:bg-[#F5F3EE]"
        style={{ paddingLeft: depth * 14 }}
      >
        <button
          type="button"
          onClick={handleSelect}
          aria-pressed={isSelected}
          className="flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFFF04] rounded"
          style={{
            fontSize: depth === 0 ? 14 : 13,
            fontWeight: isSelected ? 600 : depth === 0 ? 500 : 400,
            color: isSelected ? "#14151A" : depth === 0 ? "#14151A" : "#8B8681",
          }}
        >
          {category.name}
        </button>

        {hasChildren && (
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse" : "Expand"}
            className="shrink-0 w-6 h-6 flex items-center justify-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFFF04]"
          >
            <motion.span
              animate={{ rotate: expanded ? 90 : 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-[#8B8681]"
            >
              <ChevronRight size={14} />
            </motion.span>
          </button>
        )}
      </div>

      {hasChildren && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="pb-1">
                {category.children!.map((child) => (
                  <CategoryRow
                    key={child.id}
                    category={child}
                    depth={depth + 1}
                    selectedCategoryId={selectedCategoryId}
                    onSelect={onSelect}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

interface Props {
  categories: Category[];
  selectedCategoryId?: number;
  onSelect: (id: number) => void;
}

const CategoryAccordion = ({
  categories = [],
  selectedCategoryId,
  onSelect,
}: Props) => {
  return (
    <div role="tree" aria-label="Product categories" className="flex flex-col">
      {categories.map((category) => (
        <CategoryRow
          key={category.id}
          category={category}
          depth={0}
          selectedCategoryId={selectedCategoryId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default CategoryAccordion;
