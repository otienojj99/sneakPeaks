// import { image, img } from 'framer-motion/client';
import type {ProductImage, ProductVariation} from '../types/product.types';
import { normalizeHex } from '../components/common/ColorInput';

/**
 * Find the best matching image for a variation based on its color attribute.
 *
 * Priority:
 *   1. Image whose attributes.color matches the variation's color
 *   2. The product's primary image
 *   3. The first image in the gallery
 */


export function findVariationImage(
    variation:ProductVariation,
    gallery:ProductImage[],
): ProductImage | null {
    if(!gallery?.length) return null;

    if(variation.image_id != null){
      const explicit = gallery.find((img) => img.id === variation.image_id);
      if (explicit) return explicit;
    }

    const variationColor = normalizeHex(variation.attributes?.color ?? '')?.toLowerCase();



    // Martch by color

    if(variationColor){
        const byColor = gallery.find((img) => {
          const imageColor = normalizeHex(img.attributes?.color ?? '')?.toLowerCase();
          return imageColor;
        });

        if(byColor) return byColor;
    }

    // fall back to primary

    const primary = gallery.find((img)=>img.is_primary);

    if(primary) return primary;

    // fallback to first

    return gallery[0] ?? null;

}

/**
 * Group gallery images by their `attributes.color`.
 * Uncolored images go under the "_uncategorized" key.
 */

export function groupGalleryByColor(
  gallery: ProductImage[],
): Record<string, ProductImage[]> {
  return gallery.reduce<Record<string, ProductImage[]>>((acc, img) => {
    const key = img.attributes?.color?.toLowerCase().trim() || '_uncategorized';
    if (!acc[key]) acc[key] = [];
    acc[key].push(img);
    return acc;
  }, {});
}

/**
 * Get all unique colors available in a gallery.
 */
export function getGalleryColor(gallery: ProductImage[]): string[] {
  const colors = new Set<string>();
  gallery.forEach((img) => {
    const c = img.attributes?.color?.toLowerCase().trim();
    if (c) colors.add(c);
  });
  return Array.from(colors).sort();
}