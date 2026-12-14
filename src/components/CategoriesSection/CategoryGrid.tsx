import CategoryCard from "./CategoryCard";
import type { Category } from "../../types/category.types";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface CategoryGridProps {
  categoryTree: Category[];
  isLoading?: boolean;
}

const CategoryGrid = ({
  categoryTree = [],
  isLoading = false,
}: CategoryGridProps) => {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        role="status"
        aria-label="Loading categories"
      >
        {Array.from({ length: 6 }).map((_, index) => (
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
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="relative lg:hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={24}
          navigation={{
            prevEl: ".category-navigation-prev",
            nextEl: ".category-navigation-next",
          }}
          pagination={{
            clickable: true,
            el: ".category-pagination",
            bulletClass:
              "!h-2 !w-2 !rounded-full !bg-[#D6D1CC] !opacity-100",
            bulletActiveClass: "!bg-[#14151A] !scale-125",
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
          }}
          modules={[Navigation, Pagination]}
          aria-label="Category carousel"
        >
          {categoryTree.map((category, index) => (
            <SwiperSlide key={category.id}>
              <CategoryCard data={category} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous category"
          className="category-navigation-prev absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#14151A] shadow-lg backdrop-blur-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next category"
          className="category-navigation-next absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#14151A] shadow-lg backdrop-blur-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        <div
          className="category-pagination mt-6 flex items-center justify-center gap-2"
          aria-label="Category carousel pagination"
        />
      </div>

      <div className="hidden grid-cols-3 gap-8 lg:grid">
        {categoryTree.map((category, index) => (
          <CategoryCard key={category.id} data={category} index={index} />
        ))}
      </div>
    </>
  );
};

export default CategoryGrid;
