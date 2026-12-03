// import React from "react";
import type { Discount } from "../../types/product.types";
import DealCard from "./DealCard";

interface Props {
  deals: Discount[];
  onAction?: (deal: Discount) => void;
}

const DealsGrid = ({ deals, onAction }: Props) => {
  if (!deals || deals.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 auto-rows-[minmax(0,1fr)]">
      {deals.map((deal, index) => (
        <DealCard key={deal.id} deal={deal} index={index} onAction={onAction} />
      ))}
    </div>
  );
};

export default DealsGrid;
