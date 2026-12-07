import AnnouncementBar from "../../../components/Layout/AnnouncementBar/AnnouncementBar";
import ShopHeader from "../../../components/Layout/Header/ShopHeader";
import Footer from "../../../components/Footer/Footer";
// import ShopHero from "../../../components/Layout/ShopHero/ShopHero";
import CartDrawer from "../../../components/Layout/Shop/CartDtower/CartDrawer";
import ShopTabs from "../../../components/Layout/ShopTabs/ShopTabs";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useCallback, useMemo } from "react";
import ProductToolbar from "../../../components/Layout/ProductToolbar/ProductToolbar";
import type {
  GridColumns,
  MobileGridColumns,
} from "../../../components/Layout/ProductToolbar/GridSwitcher";
// import CategoryCollectionBanner from "../../../components/Layout/CategoryCollectionBanner/CategoryCollectionBanner";
import ShopContent from "../../../components/Layout/Shop/ShopContent/ShopContent";
// import ProductGrid from "../../../components/Layout/Shop/Products/ProductGrid";
import { useProducts } from "../../../hooks/products/useProducts";
// import YouMightAlsoLike from "../../../components/Layout/Shop/MightLikeProducts/YouMightAlsoLike";
// import DiscountShowcase from "../../../components/Layout/Shop/Products/DiscountDisplayGrid/DiscountShowcase";
// import LatestArrivals from "../../../components/Layout/Shop/Products/LatestProductsSetion/LatestArrivals";
// import LifestyleStories1 from "../../../components/Layout/Shop/LifestyleStories/LifestyleStories1";
// import { lifestyleStories } from "../../../components/Layout/Shop/LifestyleStories/lifestyleStories";
import { useTabFilters } from "../../../hooks/collections/useTabFilters";
import type { TabId } from "../../../hooks/collections/useTabFilters";
import { useCategory } from "../../../hooks/useCategories";
import { useCollection } from "../../../hooks/collections/useCollection";
import { useProductFacets } from "../../../hooks/products/useProductFacets";
import type { ColorOption, SizeOption } from "../../../types/category.types";
import { useSearchParams } from "react-router-dom";

const Shop = () => {
  const [gridColumns, setGridColumns] = useState<GridColumns>(2);
  const [mobileGridColumns, setMobileGridColumns] =
    useState<MobileGridColumns>(2);
  const [sort, setSort] = useState("Featured");

  // Temporary/products placeholder to fix missing identifier error.
  // Replace with real product data or import as needed.

  const {
    products,
    meta,
    loading: isLoading,
    error,
    links,
    // filters,
    setFilters: setProductFilters,
    resetFilters,
    goToPage,
    refetch,
    selectedIds,
    toggleSelected,
    toggleSelectAll,
    clearSelection,
    isAllSelected,
    executeBulkAction,
    bulkLoading,
  } = useProducts();

  const { facests } = useProductFacets();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get("filter") ?? "all") as TabId;
  // const { activeTab, filters, applyTab, updateFilter } =
  //   useTabFilters(initialTab);
  // const { activeTab, filters, applyTab, updateFilter } = useTabFilters("all");
  const { activeTab, filters, applyTab, updateFilter } =
    useTabFilters(initialTab);

  const sidebarColors: ColorOption[] = useMemo(
    () =>
      (facests?.color ?? []).map((rawColor) => ({
        id: rawColor,
        label: rawColor.charAt(0).toUpperCase() + rawColor.slice(1),
        hex: rawColor.startsWith("#") ? rawColor : "#8B8681",
      })),

    [facests],
  );

  // console.log("🎯 sidebarColors computed:", sidebarColors);

  const sidebarSizes: SizeOption[] = useMemo(
    () => (facests?.sizes ?? []).map((raw) => ({ id: raw, label: raw })),
    [facests],
  );

  const priceBounds = useMemo(
    () => ({
      min: facests?.price_range.min ?? 0,
      max: facests?.price_range.max ?? 100000,
    }),
    [facests],
  );

  const handleSidebarChange = useCallback(
    (f: any) => {
      if (f.price_min != null) updateFilter("price_min", f.price_min);
      if (f.price_max != null) updateFilter("price_max", f.price_max);
      // color/size not wired to backend yet — displayed but not filtered
    },
    [updateFilter],
  );

  useEffect(() => {
    setProductFilters(filters);
  }, [filters, setProductFilters]);

  const { products: dealProducts } = useProducts({
    is_on_sale: true,
    per_page: 8,
    sort_by: "created_at",
    sort_dir: "desc",
  });

  const { products: trendingProducts } = useCollection("trending", 8);
  const { products: latestProducts } = useCollection("new-arrivals", 8);

  const [selectedCategoryId, setSelectedCategoryId] = useState<
    number | undefined
  >(undefined);

  const {
    categoryTree,
    fetchTree,
    isLoading: categoriesLoading,
  } = useCategory();

  useEffect(() => {
    fetchTree();
  }, [fetchTree]);

  const handleSelectCategory = useCallback(
    (id: number | undefined) => {
      setSelectedCategoryId(id);
      updateFilter("category_id", id ?? null);
    },
    [updateFilter],
  );

  const isSupportedTab =
    activeTab === "all" ||
    activeTab === "new-arrivals" ||
    activeTab === "best-sellers";

  const visibleProducts = !isSupportedTab
    ? []
    : activeTab === "new-arrivals"
      ? products.filter((product) => product.is_new)
      : activeTab === "best-sellers"
        ? products.filter((product) => product.sales_count > 0)
        : products;

  const handleTabChange = (id: string) => {
    applyTab(id as any);
    const next = new URLSearchParams(searchParams);

    if (id === "all") {
      next.delete("filter");
    } else {
      next.set("filter", id);
    }
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    console.group(
      `🔄 Tab: "${activeTab}" | Category: ${selectedCategoryId ?? "all"}`,
    );
    // console.log("📋 Filters:", filters);
    // console.log(`📦 Grid products: ${visibleProducts.length}`);
    // console.log(`📦 Deal products: ${dealProducts.length}`);
    // console.log(`📦 Trending products: ${trendingProducts.length}`);
    // console.log(`📦 New products: ${latestProducts.length}`);
    console.groupEnd();
  }, [
    activeTab,
    selectedCategoryId,
    filters,
    visibleProducts,
    dealProducts,
    trendingProducts,
    latestProducts,
  ]);

  return (
    <>
      <AnnouncementBar />
      <ShopHeader />
      {/* <ShopHero /> */}
      <ShopTabs onChange={handleTabChange} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* <ProductGrid collection={collection} /> */}
        </motion.div>
      </AnimatePresence>

      <ProductToolbar
        productCount={visibleProducts.length}
        gridColumns={gridColumns}
        onGridChange={setGridColumns}
        mobileGridColumns={mobileGridColumns}
        onMobileGridChange={setMobileGridColumns}
        sortValue={sort}
        onSortChange={setSort}
        onOpenFilters={() => setFilterDrawerOpen(true)}
      />

      {/* Cart drawer mounted at top-level so `useCartDrawerStore` works across app */}
      <CartDrawer />

      {/* <CategoryCollectionBanner /> */}
      <ShopContent
        products={visibleProducts}
        columns={gridColumns}
        mobileColumns={mobileGridColumns}
        currentPage={meta?.current_page ?? 1}
        totalPages={meta?.last_page ?? 1}
        pageSize={meta?.per_page ?? 10}
        totalItems={meta?.total ?? 0}
        loading={isLoading}
        onPageChange={goToPage}
        // onAddToCart={onAddToCart}

        // basePath="/shop"
        categories={categoryTree}
        categoriesLoading={categoriesLoading}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={handleSelectCategory}
        colors={sidebarColors}
        sizes={sidebarSizes}
        priceBounds={priceBounds}
        onFilterChange={handleSidebarChange}
      />

      {/* <DiscountShowcase
        products={dealProducts}
        onAddToCart={(product) => console.log("Add to cart:", product)}
        onQuickView={(product) => console.log("Quick view:", product)}
        basePath="/shop"
      /> */}
      {/* <YouMightAlsoLike products={trendingProducts} /> */}
      {/* <LatestArrivals
        products={latestProducts}
        onAddToCart={(product) => console.log("Add to cart:", product)}
      /> */}
      {/* <LifestyleStories1 stories={lifestyleStories} /> */}
      <Footer />
    </>
  );
};

export default Shop;
