// hooks/discounts/useDeals.ts

import { useState, useEffect, useCallback } from "react";
import { promotionService } from "../../api/services/discountService";
import type { Discount } from "../../types/product.types";

export const useDeals = (limit = 6) => {
  const [deals, setDeals] = useState<Discount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDeals = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await promotionService.getActiveDeals(limit);
      // Defensive unwrap — handles both shapes
      const payload = (response as any)?.data ?? response;
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray((payload as any)?.data)
          ? (payload as any).data
          : [];
      setDeals(list);
    } catch (err: any) {
      setError(err?.message ?? "Failed to load deals");
    } finally {
      setIsLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  return { deals, isLoading, error, refetch: fetchDeals };
};