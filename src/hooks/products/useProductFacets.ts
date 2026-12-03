import { useState, useEffect, useCallback } from 'react';
import { productService } from '../../api/services/productService';




export interface Facets {
    color: string[];
    sizes: string[];
    price_range: { min: number; max: number };
}


export  const useProductFacets = () => {
    const [facests, setFacets] = useState<Facets | null>(null);

    const fetchFacets = useCallback(async () => {
        try {
      const response = await productService.getFacets();
      const payload = (response as any)?.data ?? response;
      setFacets(payload);
    } catch (err) {
      console.error('Failed to load facets', err);
    }
    }, []);


    useEffect(() => {
    fetchFacets();
  }, [fetchFacets]);

  return { facests };
}