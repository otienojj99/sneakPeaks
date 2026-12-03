// src/components/Layout/Header/SearchResultsPanel.tsx

import { FiSearch, FiArrowRight } from "react-icons/fi";
import type { Product } from "../../../types/product.types";

interface Props {
  query: string;
  results: Product[];
  isLoading: boolean;
  error: string | null;
  activeIndex: number;
  onSelect: (product: Product) => void;
  onHover: (index: number) => void;
}

const SearchResultsPanel = ({
  query,
  results,
  isLoading,
  error,
  activeIndex,
  onSelect,
  onHover,
}: Props) => {
  return (
    <div
      role="listbox"
      className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-2xl border border-[#E4E0D8] bg-white shadow-[0_24px_60px_-20px_rgba(20,21,26,0.25)] sm:max-h-none sm:overflow-hidden"
    >
      {/* ─── Loading ─────────────────────────────────── */}
      {isLoading && results.length === 0 && (
        <div className="p-4 space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-12 h-12 rounded-lg bg-[#F5F3EE]" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/4 bg-[#F5F3EE] rounded" />
                <div className="h-3 w-1/3 bg-[#F5F3EE] rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── Error ───────────────────────────────────── */}
      {error && !isLoading && (
        <div className="p-4 text-sm text-red-600">⚠️ {error}</div>
      )}

      {/* ─── No results ──────────────────────────────── */}
      {!isLoading &&
        !error &&
        results.length === 0 &&
        query.trim().length >= 2 && (
          <div className="p-6 text-center">
            <FiSearch size={20} className="mx-auto mb-2 text-[#8B8681]" />
            <p className="text-sm font-medium text-[#14151A]">
              No products found for "{query}"
            </p>
            <p className="text-xs text-[#8B8681] mt-1">
              Try a different name, SKU, or keyword.
            </p>
          </div>
        )}

      {/* ─── Results ─────────────────────────────────── */}
      {results.length > 0 && (
        <ul className="max-h-[calc(100dvh-14rem)] overflow-y-auto py-1 sm:max-h-[420px]">
          {results.map((product, idx) => {
            const isActive = idx === activeIndex;
            const imageUrl =
              product.featured_image?.thumbnail_url ||
              product.featured_image?.image_url ||
              product.gallery_images?.[0]?.thumbnail_url ||
              product.gallery_images?.[0]?.image_url;

            return (
              <li key={product.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => onHover(idx)}
                  onClick={() => onSelect(product)}
                  className={[
                    "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                    isActive ? "bg-[#F5F3EE]" : "hover:bg-[#F5F3EE]",
                  ].join(" ")}
                >
                  {/* Thumbnail */}
                  <div className="w-12 h-12 rounded-lg bg-[#F5F3EE] overflow-hidden shrink-0">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#8B8681] text-xs">
                        <FiArrowRight size={16} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#14151A] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#8B8681] truncate">
                      {product.brand?.name ?? "—"} ·{" "}
                      <code className="text-[10px]">{product.sku}</code>
                    </p>
                  </div>

                  {/* Price */}
                  <span className="text-sm font-semibold text-[#14151A] shrink-0">
                    KES {Number(product.selling_price).toLocaleString()}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* ─── View all ────────────────────────────────── */}
      {results.length > 0 && (
        <button
          type="button"
          disabled
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 border-t border-[#E4E0D8] bg-[#CFFF04]/10 px-4 py-3 text-sm font-semibold text-[#14151A]/50 opacity-60"
        >
          View all results for "{query}"
          <FiArrowRight size={14} className="opacity-60" />
        </button>
      )}
    </div>
  );
};

export default SearchResultsPanel;
