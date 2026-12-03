import React, { useRef, useState, useMemo } from "react";
// import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { FiX, FiUploadCloud, FiCheck, FiImage } from "react-icons/fi";
import type { ProductImage } from "../../../types/product.types";

interface ImagePickerModalProps {
  open: boolean;
  onClose: () => void;
  images: ProductImage[];
  color?: string;
  selectedId: number | null;
  onSelect: (image: ProductImage) => void;
  onUploadNew: (file: File) => Promise<ProductImage>;
}

const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  open,
  onClose,
  images,
  color,
  selectedId,
  onSelect,
  onUploadNew,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const { matching, others } = useMemo(() => {
    const needle = color?.toLowerCase().trim();
    if (!needle) {
      return { matching: images, others: [] };
    }

    const matching: ProductImage[] = [];
    const others: ProductImage[] = [];
    images.forEach((img) => {
      const imgColor = img.attributes?.color?.toLowerCase().trim();
      if (imgColor === needle) matching.push(img);
      else others.push(img);
    });
    return { matching, others };
  }, [images, color]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setIsUploading(true);
    try {
      const newImage = await onUploadNew(file);
      onSelect(newImage);
      onClose();
    } catch (err: any) {
      setUploadError(err?.message || "Upload failed");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.15 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 max-h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Select Image</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {color
                ? `Showing images tagged with "${color}" first`
                : "Choose from the product gallery"}
            </p>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* ─── Matching color section ───────────────────────── */}
          {color && matching.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  {color}
                </span>
                <span className="text-xs text-gray-400">
                  {matching.length} matching image
                  {matching.length !== 1 ? "s" : ""}
                </span>
              </div>
              <ImageGrid
                images={matching}
                selectedId={selectedId}
                onSelect={(img) => {
                  onSelect(img);
                  onClose();
                }}
              />
            </section>
          )}

          {/* ─── All other images ─────────────────────────────── */}
          {others.length > 0 && (
            <section>
              {color && matching.length > 0 && (
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                  Other images
                </p>
              )}
              <ImageGrid
                images={others}
                selectedId={selectedId}
                onSelect={(img) => {
                  onSelect(img);
                  onClose();
                }}
                dimmed
              />
            </section>
          )}

          {/* ─── Empty state ──────────────────────────────────── */}
          {images.length === 0 && !isUploading && (
            <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
              <FiImage className="mx-auto text-gray-300 mb-2" size={32} />
              <p className="text-sm text-gray-500">
                No images in the product gallery yet.
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Upload one below to get started.
              </p>
            </div>
          )}
        </div>

        {/* Footer – upload new */}
        <div className="border-t border-gray-100 px-6 py-4 bg-gray-50/50 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-700">
                Upload a new image
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {color
                  ? `It will be added to the gallery and tagged "${color}".`
                  : "It will be added to the product gallery."}
              </p>
              {uploadError && (
                <p className="text-xs text-red-500 mt-1">{uploadError}</p>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#CFFF04] hover:brightness-105 text-[#14151A] disabled:opacity-50 shrink-0"
            >
              {isUploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#14151A] border-t-transparent rounded-full animate-spin" />
                  Uploading…
                </>
              ) : (
                <>
                  <FiUploadCloud size={16} />
                  Upload
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ImageGridProps {
  images: ProductImage[];
  selectedId?: number | null;
  onSelect: (image: ProductImage) => void;
  dimmed?: boolean;
}

const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  selectedId,
  onSelect,
  dimmed = false,
}) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {images.map((img) => {
        const isSelected = img.id === selectedId;
        return (
          <button
            key={img.id}
            type="button"
            onClick={() => onSelect(img)}
            className={[
              "group relative aspect-square rounded-lg overflow-hidden border-2 transition-all",
              isSelected
                ? "border-emerald-500 ring-2 ring-emerald-500/30"
                : "border-transparent hover:border-gray-300",
              dimmed ? "opacity-70 hover:opacity-100" : "",
            ].join(" ")}
          >
            <img
              src={img.thumbnail_url || img.image_url}
              alt={img.alt_text || img.file_name}
              className="w-full h-full object-cover"
              loading="lazy"
            />

            {/* Color badge */}
            {img.attributes?.color && (
              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-black/60 text-white capitalize">
                {img.attributes.color}
              </span>
            )}

            {/* Primary indicator */}
            {img.is_primary && (
              <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-500/90 text-white">
                Primary
              </span>
            )}

            {/* Selected check */}
            {isSelected && (
              <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                <FiCheck size={12} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ImagePickerModal;
