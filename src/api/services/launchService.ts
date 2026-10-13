import API from '../axios';
import { ENDPOINTS } from '../endpoints';
import type { ApiResponse, ProductLaunch } from '../../types/product.types';

export const launchService = {
  getCurrent: (): Promise<ApiResponse<ProductLaunch | null>> =>
    API.get(`${ENDPOINTS.LAUNCHES}/current`),

  getUpcoming: (limit = 5): Promise<ApiResponse<ProductLaunch[]>> =>
    API.get(`${ENDPOINTS.LAUNCHES}/upcoming`, { params: { limit } }),
};
