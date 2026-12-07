// import React from "react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  Minus,
  Plus,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
// import type { Product } from "./types";
import type { Product } from "../../../../types/product.types";

interface Props {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    color?: string,
    size?: string,
  ) => void;
  /** Base path for full product pages, e.g. "/shop" -> "/shop/:slug" */
  basePath?: string;
}

const ProductQuickView = ({
  product,
  onClose,
  onAddToCart,
  basePath = "/shop",
}: Props) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [color, setColor] = useState<string | undefined>(undefined);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const productId = product?.id;
  const isModalOpen = product !== null;

  useEffect(() => {
    setActiveImageIndex(0);
    setColor(undefined);
    setSize(undefined);
    setQuantity(1);
  }, [productId]);

  useEffect(() => {
    if (!isModalOpen) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previousBodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const previousRootOverflow = root.style.overflow;
    const scrollbarWidth = Math.max(
      0,
      window.innerWidth - root.clientWidth,
    );
    const bodyPaddingRight =
      Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.paddingRight = `${bodyPaddingRight + scrollbarWidth}px`;
    root.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousBodyStyles.overflow;
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.paddingRight = previousBodyStyles.paddingRight;
      root.style.overflow = previousRootOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [isModalOpen, productId]);

  if (!product) return null;

  // const images = [product.featured_image, ...product.gallery_images].filter(
  //   (img): img is ProductImage => img !== null,
  // );
  const images = [
    ...(product.featured_image ? [product.featured_image] : []),
    ...(product.gallery_images ?? []).filter(
      (image) => image.id !== product.featured_image?.id,
    ),
  ];
  const availableColors = [
    ...new Set(
      product.variations
        .map((variation) => variation.color ?? variation.attributes?.color)
        .filter((variationColor): variationColor is string =>
          Boolean(variationColor),
        ),
    ),
  ];
  const availableSizes = [
    ...new Set(product.variations.map((variation) => variation.size).filter(Boolean)),
  ];

  const activeImage = images[activeImageIndex];
  const whatsappMessage = encodeURIComponent(
    `Hi! I'd like to order: ${product.brand} ${product.name} (${product.selling_price}) — ${window.location.origin}${basePath}/${product.slug}`,
  );

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-[#14151A]/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
            className="relative z-10 grid w-full max-w-3xl grid-cols-1 gap-4 overflow-y-auto overscroll-contain rounded-2xl bg-[#F5F3EE] p-4 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] sm:grid-cols-2 sm:gap-8 sm:rounded-[28px] sm:p-8"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          >
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border border-[#E4E0D8] flex items-center justify-center hover:bg-[#14151A] hover:text-[#F5F3EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A]"
            >
              <X size={16} />
            </button>

            {/* Gallery */}
            <div className="flex min-w-0 flex-col gap-3">
              <div className="h-[30dvh] min-h-[160px] max-h-[260px] w-full overflow-hidden rounded-2xl bg-white sm:aspect-square sm:h-auto sm:max-h-none">
                {activeImage ? (
                  <img
                    src={
                      activeImage.large_url ??
                      activeImage.medium_url ??
                      activeImage.image_url
                    }
                    alt={`${product.brand?.name ?? ""} ${product.name}`}
                    className="h-full w-full object-contain sm:object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#8B8681]">
                    No image available
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex min-w-0 gap-2 overflow-x-auto">
                  {images.map((image, i) => (
                    <button
                      key={image.id}
                      onClick={() => setActiveImageIndex(i)}
                      aria-label={`View image ${i + 1}`}
                      className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition-colors sm:h-14 sm:w-14"
                      style={{
                        borderColor:
                          i === activeImageIndex ? "#CFFF04" : "transparent",
                      }}
                    >
                      <img
                        src={
                          image.thumbnail_url ??
                          image.medium_url ??
                          image.image_url
                        }
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex min-w-0 flex-col gap-4">
              <div>
                <p className="text-xs text-[#8B8681]">{product.brand?.name}</p>
                <h2 className="font-display text-2xl text-[#14151A] mt-1">
                  {product.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-[#14151A]">
                  Ksh {Number(product.selling_price).toLocaleString("en-KE")}
                </span>
                {product.compare_price &&
                  product.compare_price > product.selling_price && (
                    <span className="text-sm text-[#8B8681] line-through">
                      Ksh{" "}
                      {Number(product.compare_price).toLocaleString("en-KE")}
                    </span>
                  )}
                {typeof product.rating === "number" && (
                  <span className="flex items-center gap-1 text-xs text-[#8B8681]">
                    <Star size={12} className="fill-[#CFFF04] text-[#CFFF04]" />
                    {/* {product.rating.toFixed(1)}{" "} */}
                    {product.views_count ? `(${product.views_count})` : ""}
                  </span>
                )}
              </div>

              {product.description && (
                <p className="text-sm text-[#8B8681] leading-relaxed">
                  {product.description}
                </p>
              )}

              {availableColors.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#14151A] mb-2">
                    Color
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.map((variationColor) => (
                      <button
                        key={variationColor}
                        disabled={
                          !product.variations.some(
                            (variation) =>
                              (variation.color ??
                                variation.attributes?.color) ===
                                variationColor &&
                              variation.stock > 0,
                          )
                        }
                        onClick={() => {
                          setColor(variationColor);
                          setSize(undefined);
                        }}
                        aria-label={variationColor}
                        aria-pressed={color === variationColor}
                        className="w-8 h-8 rounded-full border-2 disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{
                          background: variationColor,
                          borderColor:
                            color === variationColor ? "#CFFF04" : "#E4E0D8",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {availableSizes.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#14151A] mb-2">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map((variationSize) => (
                      <button
                        key={variationSize}
                        disabled={
                          !product.variations.some(
                            (variation) =>
                              variation.size === variationSize &&
                              (!color ||
                                (variation.color ??
                                  variation.attributes?.color) === color) &&
                              variation.stock > 0,
                          )
                        }
                        onClick={() => setSize(variationSize)}
                        aria-pressed={size === variationSize}
                        className="min-w-[40px] rounded-lg border px-2.5 py-1.5 text-xs font-medium disabled:opacity-30 disabled:cursor-not-allowed disabled:line-through transition-colors"
                        style={{
                          borderColor:
                            size === variationSize ? "#14151A" : "#E4E0D8",
                          background:
                            size === variationSize ? "#14151A" : "transparent",
                          color: size === variationSize ? "#F5F3EE" : "#14151A",
                        }}
                      >
                        {variationSize}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {typeof product.variations === "number" && (
                <p className="text-xs text-[#8B8681]">
                  {product.variations > 0
                    ? `${product.variations} in stock`
                    : "Out of stock"}
                </p>
              )}

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-[#E4E0D8]">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center text-[#14151A]"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-[#14151A]">
                    {quantity}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#14151A]"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <motion.button
                  onClick={() => onAddToCart(product, quantity, color, size)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#CFFF04] px-5 py-2.5 text-sm font-semibold text-[#14151A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14151A] focus-visible:ring-offset-2"
                >
                  <ShoppingBag size={15} /> Add To Cart
                </motion.button>
              </div>

              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 px-5 py-2.5 text-sm font-semibold text-[#14151A] hover:bg-[#25D366]/10 transition-colors"
              >
                <MessageCircle size={15} className="text-[#25D366]" /> Buy via
                WhatsApp
              </a>

              <a
                // href={`${basePath}/${product.slug}`}
                className="flex items-center justify-center gap-1.5 text-sm font-medium text-[#14151A] hover:opacity-70 transition-opacity mt-1"
              >
                View Full Details <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductQuickView;
