import React, { useState } from "react";
import DealBackground from "./DealBackground";
import DealsHeader from "./DealsHeader";
import DealsGrid from "./DealsGrid";
import { useDeals } from "../../hooks/discounts/useDeals";
import type { Discount } from "../../types/product.types";

const DealsSection: React.FC = () => {
  const { deals, isLoading, error } = useDeals(6);
  const [selectedDeal, setSelectedDeal] = useState<Discount | null>(null);

  if (isLoading) {
    return (
      <section className="relative w-full overflow-hidden py-24 sm:py-28">
        <DealBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <DealsHeader />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[30px] border border-[#E4E0D8] p-6 h-96 animate-pulse bg-gray-100"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || deals.length === 0) {
    return null; // or a small "No deals right now" message
  }
  return (
    <section className="relative w-full overflow-hidden py-24 sm:py-28">
      <DealBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <DealsHeader />
        <DealsGrid deals={deals} onAction={setSelectedDeal} />
      </div>
    </section>
  );
};

export default DealsSection;
