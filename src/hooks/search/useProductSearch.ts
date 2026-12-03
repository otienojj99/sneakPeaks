import { useState, useEffect, useRef } from 'react';
import { productService } from '../../api/services/productService';
import type { Product } from '../../types/product.types';


interface  useProductSearchOptions {
    minLength?: number;
    debounceTime?: number;
    limit?: number;
}


export const useProductSearch = ({ minLength = 2,
  debounceTime = 300,
  limit = 6,}: useProductSearchOptions = {}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const abortRef = useRef<AbortController | null>(null);
    const timeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect (() => {
        if(timeRef.current) clearTimeout(timeRef.current);

        abortRef.current?.abort();

        const trimedQuery = searchTerm.trim();

        if(trimedQuery.length < minLength) {
            setResults([]);
            setLoading(false);
            setError(null);
            return;
        }

        setLoading(true);
        setError(null);

        timeRef.current = setTimeout(async () => {
            const controller = new AbortController();
            abortRef.current = controller;

            try {
                const response = await productService.getAll({
               search: trimedQuery,
               per_page: limit,
                page: 1,
        });

        if (controller.signal.aborted) return;
          const payload = (response as any)?.data ?? response;
          const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];


          setResults(list);
            }catch (err: any) {
                 if (controller.signal.aborted) return;
            if (err?.name === 'AbortError' || err?.code === 'ERR_CANCELED') return;
            setError(err?.message ?? 'Search failed');
            setResults([]);
            }finally {
                 if (!controller.signal.aborted) setLoading(false);
            }
        }, debounceTime);

        return () => {
            if (timeRef.current) clearTimeout(timeRef.current);
            abortRef.current?.abort();
        }
        
    }, [searchTerm, minLength, debounceTime, limit])

    return {searchTerm, setSearchTerm, results, loading, error };
  }