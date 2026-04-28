// app/components/AddClothingForm.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { uploadToCloudinary } from "@/lib/cloudinary";
import Image from "next/image";

// Form validation schema
const clothingSchema = z.object({
  name: z
    .string()
    .min(1, "Item name is required")
    .min(2, "Name must be at least 2 characters"),
  category: z.enum([
    "top",
    "bottom",
    "shoes",
    "accessory",
    "dress",
    "outerwear",
  ]),
  tags: z.string().optional(),
  image: z.instanceof(File, { message: "Please upload an image" }),
});

type ClothingFormData = z.infer<typeof clothingSchema>;

const categories = [
  { value: "top", label: "👕 Top", color: "bg-blue-100" },
  { value: "bottom", label: "👖 Bottom", color: "bg-green-100" },
  { value: "dress", label: "👗 Dress", color: "bg-pink-100" },
  { value: "shoes", label: "👟 Shoes", color: "bg-yellow-100" },
  { value: "outerwear", label: "🧥 Outerwear", color: "bg-purple-100" },
  { value: "accessory", label: "💍 Accessory", color: "bg-orange-100" },
];

export function AddClothingForm() {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<ClothingFormData>({
    resolver: zodResolver(clothingSchema),
  });

  const selectedCategory = watch("category");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("image", file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const onSubmit = async (data: ClothingFormData) => {
    setUploading(true);
    setError(null);

    try {
      // Upload to Cloudinary
      const imageUrl = await uploadToCloudinary(data.image);

      // Process tags (comma separated to array)
      const tagsArray = data.tags
        ? data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [];

      // Send to your API
      const response = await fetch("/api/clothes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          category: data.category,
          tags: tagsArray,
          imageUrl,
        }),
      });

      if (!response.ok) throw new Error("Failed to save item");

      // Success - reset form
      reset();
      setPreviewUrl(null);
      alert("Clothing item added successfully! 🎉");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto space-y-6 p-6 bg-background rounded-lg shadow-lg"
    >
      <h2 className="text-2xl font-bold text-center">Add New Clothing Item</h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>
      )}

      {/* Image Upload */}
      <div className="space-y-2">
        <label className="block font-medium">Clothing Image *</label>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-gray-5">
            {previewUrl ? (
              <div className="relative w-full h-full">
                <Image
                  src={previewUrl}
                  alt="Preview"
                  fill
                  className="object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewUrl(null);
                    setValue("image", undefined as any);
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                >
                  ✕
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg
                  className="w-8 h-8 mb-4 text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A4 4 0 0 0 6 5.5 3 3 0 0 0 3 8H2a2 2 0 0 0 0 4h2m-4 0h4M6 9h4M8 7v4"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500">Click to upload</p>
                <p className="text-xs text-gray-500">
                  PNG, JPG or WEBP (Max 5MB)
                </p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>
        {errors.image && (
          <p className="text-red-500 text-sm">{errors.image.message}</p>
        )}
      </div>

      {/* Item Name */}
      <div className="space-y-2">
        <label className="block font-medium">Item Name *</label>
        <input
          {...register("name")}
          type="text"
          placeholder="e.g., Blue Denim Jacket"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="block font-medium">Category *</label>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((cat) => (
            <label
              key={cat.value}
              className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                selectedCategory === cat.value
                  ? `${cat.color} ring-2 ring-blue-500`
                  : "bg-muted"
              }`}
            >
              <input
                type="radio"
                value={cat.value}
                {...register("category")}
                className="hidden"
              />
              <span className="text-muted-foreground">{cat.label}</span>
            </label>
          ))}
        </div>
        {errors.category && (
          <p className="text-red-500 text-sm">{errors.category.message}</p>
        )}
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <label className="block font-medium">
          Tags <span className="text-sm text-gray-500">(comma separated)</span>
        </label>
        <input
          {...register("tags")}
          type="text"
          placeholder="e.g., casual, blue, winter, favorite"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500">
          Add tags to help organize and filter your wardrobe
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={uploading}
        className="w-full py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {uploading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Uploading...
          </span>
        ) : (
          "Add to Wardrobe"
        )}
      </button>
    </form>
  );
}
