// hooks/products/useProductImages.ts

import { useState, useCallback } from 'react';
import { productService } from '../../api/services/productService';
import type { ProductImage, ProductImageAttributes } from '../../types/product.types';
import toast from 'react-hot-toast';

interface UseProductImagesReturn {
  images: ProductImage[];
  loading: boolean;
  uploading: boolean;
  error: string | null;
  fetchImages: (productId: number) => Promise<void>;
  uploadImages: (productId: number, files: File[], attributes?: ProductImageAttributes) => Promise<ProductImage[]>;
  uploadImage: (productId: number, file: File, attributes?: ProductImageAttributes) => Promise<ProductImage>;
  deleteImage: (productId: number, imageId: number) => Promise<void>;
  setPrimary: (productId: number, imageId: number) => Promise<void>;
  reorderImages: (productId: number, orderedIds: number[]) => Promise<void>;
}

export function useProductImages(): UseProductImagesReturn {
  const [images, setImages] = useState<ProductImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = useCallback(async (productId: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getImages(productId);
      if (res.success) {
        let imageData: ProductImage[] = [];
        if (Array.isArray(res.data)) {
          imageData = res.data;
        } else if (Array.isArray((res.data as any)?.data)) {
          imageData = (res.data as any).data;
        } else if (Array.isArray((res.data as any)?.images)) {
          imageData = (res.data as any).images;
        }
        setImages(imageData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch images');
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Single-file upload (unchanged) ────────────────────
  const uploadImage = useCallback(
    async (
      productId: number,
      file: File,
      attributes?: ProductImageAttributes,
    ): Promise<ProductImage> => {
      setError(null);
      try {
        const res = await productService.uploadImage(productId, file, attributes);
        if (!res.success || !res.data) {
          throw new Error(res.message || 'Upload failed');
        }
        const created = res.data as ProductImage;
        setImages((prev) => [...prev, created]);
        return created;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Upload failed';
        setError(msg);
        throw err;
      }
    },
    [],
  );

  // ─── Multi-file upload — LOOPS over files ──────────────
  const uploadImages = useCallback(
    async (
      productId: number,
      files: File[],
      attributes?: ProductImageAttributes,
    ): Promise<ProductImage[]> => {
      if (files.length === 0) return [];

      setUploading(true);
      setError(null);

      const created: ProductImage[] = [];
      const failures: { file: string; message: string }[] = [];

      try {
        // Upload sequentially — one POST per file
        // (parallel would work too, but sequential preserves order & is gentler on S3)
        for (const file of files) {
          try {
            const res = await productService.uploadImage(productId, file, attributes);
            if (res.success && res.data) {
              const img = res.data as ProductImage;
              created.push(img);
              // Live UI update — the user sees each image appear
              setImages((prev) => [...prev, img]);
            } else {
              failures.push({
                file: file.name,
                message: res.message || 'Upload failed',
              });
            }
          } catch (err: any) {
            failures.push({
              file: file.name,
              message: err?.message ?? 'Upload failed',
            });
          }
        }

        // Summary toasts
        if (created.length > 0) {
          toast.success(
            created.length === 1
              ? 'Image uploaded'
              : `${created.length} images uploaded`,
          );
        }
        if (failures.length > 0) {
          toast.error(
            `${failures.length} file(s) failed:\n${failures
              .map((f) => `• ${f.file}`)
              .join('\n')}`,
          );
          // Store only the failures in `error` so the UI can highlight them if needed
          setError(failures.map((f) => f.file).join(', '));
        }

        return created;
      } finally {
        setUploading(false);
      }
    },
    [],
  );

  const deleteImage = useCallback(async (productId: number, imageId: number) => {
    try {
      await productService.deleteImage(productId, imageId);
      setImages((prev) => prev.filter((img) => img.id !== imageId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
      throw err;
    }
  }, []);

  const setPrimary = useCallback(
    async (productId: number, imageId: number) => {
      try {
        await productService.setPrimaryImage(productId, imageId);
        await fetchImages(productId);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to set primary');
        throw err;
      }
    },
    [fetchImages],
  );

  const reorderImages = useCallback(
    async (productId: number, orderedIds: number[]) => {
      setImages((prev) => {
        const map = new Map(prev.map((img) => [img.id, img]));
        return orderedIds
          .map((id, index) => {
            const img = map.get(id);
            return img ? { ...img, sort_order: index } : null;
          })
          .filter(Boolean) as ProductImage[];
      });

      try {
        await productService.reorderImages(productId, orderedIds);
      } catch {
        await fetchImages(productId);
      }
    },
    [fetchImages],
  );

  return {
    images,
    loading,
    uploading,
    error,
    fetchImages,
    uploadImages,
    uploadImage,
    deleteImage,
    setPrimary,
    reorderImages,
  };
}