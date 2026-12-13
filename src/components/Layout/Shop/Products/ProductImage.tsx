// import React from "react";
import { motion } from "framer-motion";
import type { Product } from "../../../../types/product.types";

export type ProductImageSize = "medium" | "large";

export interface ProductImageSizes {
  mobile: ProductImageSize;
  tablet: ProductImageSize;
  desktop: ProductImageSize;
}

interface Props {
  product: Product;
  hovered: boolean;
  imageSizes?: ProductImageSizes;
}

const ProductImage = ({ product, hovered, imageSizes }: Props) => {
  const primary = product.featured_image || product.gallery_images?.[0];
  const secondary = product.gallery_images?.find((src) => src !== primary);

  const getImageUrl = (
    image: NonNullable<typeof primary>,
    size: ProductImageSize,
  ) =>
    (size === "large" ? image.large_url : image.medium_url) ??
    image.medium_url ??
    image.image_url;

  const renderImage = (
    image: NonNullable<typeof primary>,
    alt: string,
    size: ProductImageSize,
    animate: { opacity: number; scale: number },
    isSecondary = false,
  ) => (
    <picture className="absolute inset-0">
      {imageSizes && (
        <>
          <source
            media="(min-width: 1024px)"
            srcSet={getImageUrl(image, imageSizes.desktop)}
          />
          <source
            media="(min-width: 640px)"
            srcSet={getImageUrl(image, imageSizes.tablet)}
          />
        </>
      )}
      <motion.img
        src={getImageUrl(image, size)}
        alt={alt}
        aria-hidden={isSecondary || undefined}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-contain"
        animate={animate}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </picture>
  );

  return (
    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-[28px] bg-white">
      {primary && (
        renderImage(
          primary,
          `${product.brand?.name ?? ""} ${product.name}`,
          imageSizes?.mobile ?? "medium",
          {
            scale: hovered ? 1.06 : 1,
            opacity: secondary && hovered ? 0 : 1,
          },
        )
      )}
      {secondary && (
        renderImage(
          secondary,
          `${product.name} alternate view`,
          imageSizes?.mobile ?? "medium",
          {
            opacity: hovered ? 1 : 0,
            scale: hovered ? 1.06 : 1,
          },
          true,
        )
      )}
    </div>
  );
};

export default ProductImage;
