import React, { useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import type {
  ProductVariation,
  ProductImage,
} from "../../../types/product.types";
import Button from "../../common/Button";
import Input from "../../common/Input";
import ConfirmDialog from "../../common/ConfirmDialog";
import { FiImage } from "react-icons/fi";
import ImagePickerModal from "../products/ImagePickerModal";
import { useProductImages } from "../../../hooks/products/useProductImages";
import {
  findVariationImage,
  getGalleryColor,
} from "../../../utils/variationImageMatcher";
import { useProductVariations } from "../../../hooks/products/useProductVariations";
import ColorInput, { normalizeHex } from "../../common/ColorInput";

type VariationFormData = {
  product_item_id: number;
  sku: string;
  name: string;
  size: string;
  stock: number;
  price_adjustment: number;
  color: string;
  // image_id: number | null;
  is_active: boolean;
};

interface ProductVariationsSectionProps {
  productId?: number; // undefined for new products (variations managed in-form)
  variations: ProductVariation[];
  onVariationsChange: (variations: ProductVariation[]) => void;
  sellingPrice: number;
  gallery: ProductImage[];
  onGalleryChange?: () => Promise<void>;
}

interface VariationFormState {
  open: boolean;
  editIndex: number | null; // null = adding new
  data: VariationFormData;
}

const emptyVariation: VariationFormData = {
  product_item_id: 0,
  sku: "",
  name: "",
  size: "",
  stock: 0,
  price_adjustment: 0,
  // image_id: null,
  color: "",
  is_active: true,
};

const ProductVariationsSection: React.FC<ProductVariationsSectionProps> = ({
  productId,
  variations,
  onVariationsChange,
  sellingPrice,
  gallery,
  onGalleryChange,
}) => {
  const [localVariations, setLocalVariations] = useState<ProductVariation[]>(
    Array.isArray(variations) ? variations : [],
  );
  const [formState, setFormState] = useState<VariationFormState>({
    open: false,
    editIndex: null,
    data: { ...emptyVariation },
  });

  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [overrideImageId, setOverrideImageId] = useState<number | null>(null);
  const { uploadImage } = useProductImages();
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isDeleting, setIsDeleting] = useState(false);
  const {
    variations: apiVariations,
    fetchVariations,
    addVariation,
    updateVariation,
    deleteVariation,
  } = useProductVariations();
  const [loadedProductId, setLoadedProductId] = useState<number | null>(null);

  useEffect(() => {
    if (productId) {
      setLocalVariations([]);
      setLoadedProductId(null); // 👈 mark "not loaded yet"
      fetchVariations(productId);
    }
  }, [productId, fetchVariations]);

  useEffect(() => {
    if (!productId) return;
    if (!Array.isArray(apiVariations)) return;

    // Only trust the hook's data once we have it
    // (it will be [] between products, then the fresh list)
    setLocalVariations(apiVariations);
    setLoadedProductId(productId);
  }, [apiVariations, productId]);

  useEffect(() => {
    if (productId) return;
    if (Array.isArray(variations)) {
      setLocalVariations(variations);
    }
  }, [productId, variations]);

  const openAdd = () =>
    setFormState({
      open: true,
      editIndex: null,
      data: {
        ...emptyVariation,
        product_item_id: productId ?? 0,
      },
    });

  const galleryColors = useMemo(() => getGalleryColor(gallery), [gallery]);
  const previewVariations = useMemo<ProductVariation>(
    () => ({
      id: undefined,
      product_item_id: productId ?? 0,
      sku: formState.data.sku,
      name: formState.data.name,
      size: formState.data.size,
      attributes: formState.data.color ? { color: formState.data.color } : null,
      price_adjustment: formState.data.price_adjustment,
      final_price: sellingPrice + formState.data.price_adjustment,
      price: sellingPrice,
      stock: formState.data.stock,
      is_active: formState.data.is_active,
    }),
    [formState.data, productId, sellingPrice],
  );

  // const matchedImage = useMemo(
  //   () => findVariationImage(previewVariations, gallery),
  //   [previewVariations, gallery],
  // );

  const autoMatchedImage = useMemo(
    () => findVariationImage(previewVariations, gallery),
    [previewVariations, gallery],
  );

  const handleImagePicked = (img: ProductImage) => {
    const editIndex = formState.editIndex;

    if (editIndex !== null) {
      // Editing an existing row → update that row
      setLocalVariations((prev) => {
        const next = [...prev];
        const current = next[editIndex];

        if (!current) return prev;

        next[editIndex] = {
          ...current,
          image_id: img.id,
        };
        return next;
      });
    }

    // Also update the form's override so the inline preview matches
    setOverrideImageId(img.id);
  };
  const resolvedImage = useMemo(() => {
    if (overrideImageId != null) {
      return (
        gallery.find((img) => img.id === overrideImageId) ?? autoMatchedImage
      );
    }
    return autoMatchedImage;
  }, [overrideImageId, gallery, autoMatchedImage]);

  useEffect(() => {
    // If the color changes, drop any manual override so auto-match kicks in again
    setOverrideImageId(null);
  }, [formState.data.color]);

  const openEdit = (index: number) => {
    const v = localVariations[index];
    setFormState({
      open: true,
      editIndex: index,
      data: {
        product_item_id: v.product_item_id,
        name: v.name ?? "",
        sku: v.sku ?? "",
        size: v.size ?? "",
        stock: v.stock,
        price_adjustment: v.price_adjustment,
        // final_price: v.final_price,
        // price: v.price,
        color: v.attributes?.color ?? "",
        is_active: v.is_active,
      },
    });
  };

  const closeForm = () => {
    setFormState({ open: false, editIndex: null, data: { ...emptyVariation } });
    setFormErrors({});
  };

  const validateVariation = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formState.data.sku?.trim()) errs.sku = "SKU is required";
    if (!formState.data.size?.trim()) errs.size = "Size is required";
    if (formState.data.stock < 0) errs.stock = "Stock cannot be negative";

    // Check for duplicate SKU
    const isDuplicate = localVariations.some(
      (v, i) => v.sku === formState.data.sku && i !== formState.editIndex,
    );
    if (isDuplicate) errs.sku = "Duplicate SKU";

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /**
   * Build a valid API payload from the current form state.
   * - Fills `name` from SKU if empty (backend requires it).
   * - Computes `price` (base) and `final_price` (base + adjustment).
   * - Trims strings.
   */

  const buildVariationPayload = (data: VariationFormData) => {
    const price = sellingPrice; // base price
    const final_price = sellingPrice + (data.price_adjustment ?? 0);
    const normalizedColor = normalizeHex(data.color);
    const editIndex = formState.editIndex;
    const current = editIndex !== null ? localVariations[editIndex] : null;
    return {
      product_item_id: productId ?? data.product_item_id,
      sku: data.sku.trim(),
      name: data.name.trim() || data.sku.trim() || `Variant ${data.size}`,
      size: data.size.trim(),
      stock: data.stock,
      price_adjustment: data.price_adjustment ?? 0,
      price, // 👈 base price sent to backend
      final_price, // 👈 computed on the server too, but sent for clarity
      // image_id: data.image_id ?? null,
      attributes: normalizedColor
        ? { color: normalizedColor.toLowerCase() } // 👈 normalized
        : null,

      image_id: overrideImageId ?? current?.image_id ?? null,
      is_active: data.is_active ?? true,
    };
  };

  const saveVariation = async () => {
    if (!validateVariation()) return;

    const payload = buildVariationPayload(formState.data);

    if (!productId) {
      const updated =
        formState.editIndex !== null
          ? localVariations.map((v, i) =>
              i === formState.editIndex ? { ...v, ...payload } : v,
            )
          : [...localVariations, { ...payload, id: undefined }];

      setLocalVariations(updated);
      onVariationsChange(updated);
      closeForm();
      return;
    }
    try {
      const editIndex = formState.editIndex;

      if (editIndex !== null) {
        // const updated = [...localVariations];
        const current = localVariations[editIndex];

        if (current.id) {
          await updateVariation(productId, current.id, payload);
        } else {
          const updated = [...localVariations];
          updated[editIndex] = { ...current, ...payload };
          setLocalVariations(updated);
          onVariationsChange(updated);
        }
      } else {
        await addVariation(productId, payload);
      }

      // 🔁 Refetch so localVariations matches the backend

      await fetchVariations(productId);
      onVariationsChange?.([]); // signal parent (optional)

      closeForm();
    } catch (error) {
      console.error("Error saving variation:", error);
    }
  };

  const confirmDelete = async () => {
    if (deleteIndex === null || !productId) return;

    const variationToDelete = localVariations[deleteIndex];

    if (variationToDelete.id == null) {
      const updated = localVariations.filter((_, idx) => idx !== deleteIndex);
      setLocalVariations(updated);
      onVariationsChange(updated);
      setDeleteIndex(null);
      toast.success(`Unsaved variation "${variationToDelete.sku}" removed.`);
      return;
    }

    // setIsDeleting(true);

    try {
      await deleteVariation(productId, variationToDelete.id);
      // console.log({         productId,         variationId: variationToDelete.id,       });
      await fetchVariations(productId);
      setDeleteIndex(null);
      toast.success(
        `Variation "${variationToDelete.sku}" deleted successfully`,
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to delete variation";
      console.error("Error deleting variation:", error);
      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  const totalVariationStock = localVariations.reduce(
    (sum, v) => sum + v.stock,
    0,
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Variations</h2>
          <p className="text-sm text-gray-500">
            {localVariations.length} variation
            {localVariations.length !== 1 ? "s" : ""} · {totalVariationStock}{" "}
            total units
          </p>
        </div>
        <Button variant="secondary" size="sm" type="button" onClick={openAdd}>
          + Add Variation
        </Button>
      </div>

      {localVariations.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
          <p className="text-sm text-gray-500">No variations added yet</p>
          <Button
            variant="primary"
            size="sm"
            type="button"
            className="mt-3"
            onClick={openAdd}
          >
            Add First Variation
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-gray-600">
                  SKU
                </th>
                <th className="px-4 py-2 text-left font-medium text-gray-600">
                  Size
                </th>
                <th className="px-4 py-2 text-center font-medium text-gray-600">
                  Stock
                </th>
                <th className="px-4 py-2 text-right font-medium text-gray-600">
                  Price Adj.
                </th>
                <th className="px-4 py-2 text-right font-medium text-gray-600">
                  Final Price
                </th>
                {/* // Image selection, of the image with the color in the attbutes
                that matches the sneaker, eg red sneakers get the image with red
                color in the attributes */}
                <th className="px-4 py-2 text-right font-medium text-gray-600">
                  Image
                </th>
                <th className="px-4 py-2 text-left font-medium text-gray-600">
                  Color
                </th>
                <th className="px-4 py-2 text-right font-medium text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {localVariations.map((v, idx) => {
                const finalPrice = v.final_price;
                const lowStock = v.stock <= 2;
                const outOfStock = v.stock <= 0;

                return (
                  <tr
                    key={
                      v.id != null
                        ? `variant-${v.id}`
                        : `variant-${v.sku}-${idx}`
                    }
                    className="hover:bg-gray-50"
                  >
                    <td className="px-4 py-2">
                      <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">
                        {v.sku}
                      </code>
                    </td>
                    <td className="px-4 py-2 text-gray-700">{v.size}</td>
                    <td className="px-4 py-2 text-center">
                      <span
                        className={[
                          "inline-flex px-2 py-0.5 rounded-full text-xs font-medium",
                          outOfStock
                            ? "bg-red-100 text-red-800"
                            : lowStock
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800",
                        ].join(" ")}
                      >
                        {v.stock}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right text-gray-600">
                      {v.price_adjustment != null &&
                        v.price_adjustment !== 0 && (
                          <span
                            className={
                              v.price_adjustment > 0
                                ? "text-green-600"
                                : "text-red-600"
                            }
                          >
                            {v.price_adjustment > 0 ? "+" : ""}
                            {v.price_adjustment.toLocaleString()}
                          </span>
                        )}
                      {(v.price_adjustment == null ||
                        v.price_adjustment === 0) && (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-right font-medium text-gray-900">
                      KES{" "}
                      {finalPrice != null ? finalPrice.toLocaleString() : "—"}
                    </td>

                    {/* // TODO: show the image with the color in the attributes that matches the sneaker, eg red sneakers get the image with red color in the attributes
                     */}

                    <td>
                      {(() => {
                        const img = findVariationImage(v, gallery);
                        return img ? (
                          <img
                            src={img.thumbnail_url || img.image_url}
                            alt={v.sku}
                            className="w-16 h-16 object-cover rounded"
                          />
                        ) : (
                          <span className="text-xs text-gray-400">
                            No Image
                          </span>
                        );
                      })()}
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {v.attributes?.color || (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="xs"
                          type="button"
                          onClick={() => openEdit(idx)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          type="button"
                          className="text-red-600 hover:text-red-800"
                          onClick={() => setDeleteIndex(idx)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit inline form */}
      {formState.open && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">
            {formState.editIndex !== null ? "Edit Variation" : "Add Variation"}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input
              label="SKU"
              required
              value={formState.data.sku}
              error={formErrors.sku}
              onChange={(e) =>
                setFormState((s) => ({
                  ...s,
                  data: {
                    ...s.data,
                    sku: (e.target as HTMLInputElement).value,
                  },
                }))
              }
              placeholder="SNK-AJ1-RBK-7"
            />
            <Input
              label="Size"
              required
              value={formState.data.size}
              error={formErrors.size}
              onChange={(e) =>
                setFormState((s) => ({
                  ...s,
                  data: {
                    ...s.data,
                    size: (e.target as HTMLInputElement).value,
                  },
                }))
              }
              placeholder="US 7 / EU 40"
            />
            <Input
              label="Stock"
              type="number"
              value={formState.data.stock}
              error={formErrors.stock}
              onChange={(e) =>
                setFormState((s) => ({
                  ...s,
                  data: {
                    ...s.data,
                    stock: Number((e.target as HTMLInputElement).value),
                  },
                }))
              }
            />
            <Input
              label="Price Adjustment"
              type="number"
              value={formState.data.price_adjustment}
              onChange={(e) =>
                setFormState((s) => ({
                  ...s,
                  data: {
                    ...s.data,
                    price_adjustment:
                      Number((e.target as HTMLInputElement).value) || 0,
                  },
                }))
              }
              description={`Final: KES ${(
                sellingPrice + (formState.data.price_adjustment || 0)
              ).toLocaleString()}`}
            />

            {/* image selection, of the image with the color in the attbutes that matches the sneaker, eg red sneakers get the image with red color in the attributes */}
            <div className="col-span-2 md:col-span-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image
              </label>

              <ColorInput
                label="Color"
                value={formState.data.color}
                onChange={(val) =>
                  setFormState((s) => ({
                    ...s,
                    data: { ...s.data, color: val },
                  }))
                }
                placeholder="FF0000"
              />

              {/* Suggestions from existing gallery colors */}
              <datalist id="gallery-colors">
                {galleryColors.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>

              {/* Matched image preview */}
              <div className="col-span-2 md:col-span-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Matched Image
                </label>
                {resolvedImage ? (
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        resolvedImage.thumbnail_url || resolvedImage.image_url
                      }
                      alt={formState.data.sku}
                      className="w-16 h-16 object-cover rounded border"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-gray-500">
                        {overrideImageId
                          ? "Manually selected"
                          : formState.data.color
                            ? `Auto-matched by color "${formState.data.color}"`
                            : "Primary image"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setImagePickerOpen(true)}
                        className="text-xs font-medium text-emerald-600 hover:text-emerald-700 self-start"
                      >
                        Change image
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300">
                      <FiImage size={20} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setImagePickerOpen(true)}
                      className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
                    >
                      Select or upload image
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              size="sm"
              type="button"
              onClick={closeForm}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="button"
              onClick={saveVariation}
            >
              {formState.editIndex !== null ? "Update" : "Add"}
            </Button>
          </div>
        </div>
      )}

      <ImagePickerModal
        open={imagePickerOpen}
        onClose={() => setImagePickerOpen(false)}
        images={gallery}
        color={formState.data.color}
        selectedId={overrideImageId ?? resolvedImage?.id ?? null}
        onSelect={(img) => {
          setOverrideImageId(img.id);
        }}
        onUploadNew={async (file) => {
          // console.log("🖼️ Upload click — productId:", productId);
          // console.log("🖼️ URL:", `/api/products/${productId}/images`);
          if (!productId) throw new Error("Save the product first");
          const uploaded = await uploadImage(productId, file, {
            color: formState.data.color || undefined,
          });
          handleImagePicked(uploaded);
          // Parent should refetch gallery; expose a callback
          await onGalleryChange?.();
          return uploaded;
        }}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={deleteIndex !== null}
        onClose={() => setDeleteIndex(null)}
        onConfirm={confirmDelete}
        title="Delete Variation"
        message={
          deleteIndex !== null
            ? `Delete variation "${localVariations[deleteIndex]?.sku}" (${localVariations[deleteIndex]?.size})?`
            : ""
        }
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
};

export default ProductVariationsSection;
