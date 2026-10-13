import { useState, useEffect, useCallback } from 'react';
import { launchService } from '../../api/services/launchService';
import type { ProductLaunch } from '../../types/product.types';
import toast from 'react-hot-toast';



export const useLaunch = () => {
    const [launch, setLaunch] = useState<ProductLaunch | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    const fetchLaunch = useCallback(async () =>{
        setIsLoading(true);
    setError(null);

    try{
        const response = await launchService.getCurrent();

      // Handle axios-unwrapped OR raw response
      const payload = (response as any)?.data ?? response;
      // payload may be `null` (no active launch) or a launch object
      const data =
        payload && typeof payload === 'object' && 'title' in payload
          ? payload
          : payload?.data ?? null;

      setLaunch(data ?? null);
    }catch(err: any){
      setError(err?.message ?? 'Failed to load launch');
      toast.error('Failed to load launch');
    }finally{
        setIsLoading(false);
    }
    }, []);

    useEffect(() => {
    fetchLaunch();
  }, [fetchLaunch]);

  return { launch, isLoading, error, refetch: fetchLaunch };
}