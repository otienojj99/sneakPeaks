// src/components/Layout/Header/SearchBar.tsx

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { useProductSearch } from "../../../hooks/search/useProductSearch";
import SearchResultsPanel from "./SearchResultsPanel";
import type { Product } from "../../../types/product.types";
import ProductQuickView from "../Shop/Products/ProductQuickView";
import { useCartStore } from "../Shop/store/cart/cartStore";

interface Props {
  isMobile?: boolean;
}

const SearchBar: React.FC<Props> = ({ isMobile = false }) => {
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  const { searchTerm, setSearchTerm, results, loading, error } =
    useProductSearch({
      minLength: 2,
      debounceTime: 300,
      limit: 6,
    });

  const showPanel = focused && searchTerm.trim().length >= 2;

  // ─── Click outside to close ────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ─── Selection ────────────────────────────────────
  const handleSelect = (product: Product) => {
    setFocused(false);
    setSearchTerm("");
    setQuickViewProduct(product);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showPanel) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) =>
          results.length === 0 ? -1 : (i + 1) % results.length,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) =>
          results.length === 0 ? -1 : i <= 0 ? results.length - 1 : i - 1,
        );
        break;
      case "Enter":
        e.preventDefault();
        if (activeIndex >= 0 && results[activeIndex]) {
          handleSelect(results[activeIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        setFocused(false);
        inputRef.current?.blur();
        break;
    }
  };

  return (
    <>
      <div
        ref={wrapperRef}
        className={`relative ${isMobile ? "w-full min-w-0" : ""}`}
      >
        <motion.div
          className="flex w-full items-center gap-2 rounded-full border bg-white px-4 py-2.5"
          style={{ borderColor: focused ? "#CFFF04" : "#E4E0D8" }}
          animate={{
            width: isMobile ? "100%" : focused ? 380 : 320,
            boxShadow: focused
              ? "0 0 0 4px rgba(207,255,4,0.15)"
              : "0 1px 2px rgba(20,21,26,0.04)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Search size={16} className="shrink-0 text-[#8B8681]" />
          <input
            ref={inputRef}
            autoFocus={isMobile}
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setActiveIndex(-1);
              setSearchTerm(e.target.value);
            }}
            onFocus={() => setFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search sneakers, SKU…"
            aria-label="Search products"
            aria-expanded={showPanel}
            aria-controls={
              isMobile
                ? "mobile-search-results-panel"
                : "search-results-panel"
            }
            aria-autocomplete="list"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#14151A] placeholder:text-[#8B8681] focus:outline-none"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="shrink-0 text-[#8B8681] transition-colors hover:text-[#14151A]"
            >
              <X size={14} />
            </button>
          )}
        </motion.div>

        <AnimatePresence>
          {showPanel && (
            <motion.div
              id={
                isMobile
                  ? "mobile-search-results-panel"
                  : "search-results-panel"
              }
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <SearchResultsPanel
                query={searchTerm}
                results={results}
                isLoading={loading}
                error={error}
                activeIndex={activeIndex}
                onSelect={handleSelect}
                onHover={setActiveIndex}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, quantity, color, size) => {
          addItem(product, quantity, undefined, size, color);
          setQuickViewProduct(null);
        }}
      />
    </>
  );
};

export default SearchBar;
