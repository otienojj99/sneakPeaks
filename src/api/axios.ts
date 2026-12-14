import axios from 'axios';
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export class ApiError extends Error {
  public status: number;
  public body: unknown;
  public response?: AxiosResponse<unknown>;

  constructor(
    status: number,
    body: unknown,
    message?: string,
    response?: AxiosResponse<unknown>,
  ) {
    super(message ?? `API Error ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
    this.response = response;
  }
}

const API: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: false,
  headers: {
    Accept: 'application/json',
  },
});

// Request interceptor — attach token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor — handle errors
API.interceptors.response.use(
  (response) => response,
  (error: AxiosError<unknown>) => {
    const status = error.response?.status ?? 0;
    const body = error.response?.data ?? null;
    const message =
      typeof body === 'object' && body && 'message' in body
        ? (body as any).message || error.message
        : error.message || 'Network Error';

    const url = error.config?.url ?? '';
    const isLoginRequest =
      url.includes('/login') ||
      url.includes('/passkeys/') ||
      url.includes('/customers/register');

    if (status === 401 && !isLoginRequest) {
      // Session expired — clear tokens silently, NO redirect.
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    return Promise.reject(new ApiError(status, body, message, error.response));
  },
);

export const apiClient = {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return API.get(url, config);
  },

  post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return API.post(url, data, config);
  },

  put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return API.put(url, data, config);
  },

  patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return API.patch(url, data, config);
  },

  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return API.delete(url, config);
  },

  upload<T>(url: string, formData: FormData): Promise<T> {
    // No Content-Type header — axios auto-generates multipart boundary
    return API.post(url, formData);
  },
};

export default API;