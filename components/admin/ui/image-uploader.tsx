"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import Image from "next/image";
import { MediaPickerModal } from "@/components/admin/media/media-picker-modal";

interface ImageUploaderProps {
  label: string;
  name: string;
  defaultValue?: string;
  description?: string;
}

export function ImageUploader({
  label,
  name,
  defaultValue,
  description,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string>(defaultValue || "");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelect = (url: string) => {
    setPreview(url);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input type="hidden" name={name} value={preview} />

      <div className="flex items-start gap-4">
        {/* Preview Box */}
        <div className="relative w-32 h-32 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center overflow-hidden group">
          {preview ? (
            <>
              <Image
                src={preview}
                alt="Preview"
                fill
                className="object-contain p-2"
              />
              <button
                type="button"
                onClick={() => setPreview("")}
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </>
          ) : (
            <span className="text-gray-400 text-xs text-center px-2">
              Chưa có ảnh
            </span>
          )}
        </div>

        {/* Button mở Modal */}
        <div className="flex-1">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)} // Mở Modal
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer shadow-sm transition-colors"
          >
            <Upload className="w-4 h-4" />
            Chọn hình ảnh
          </button>
          {description && (
            <p className="mt-2 text-xs text-gray-500">{description}</p>
          )}
        </div>
      </div>

      {/* Render Modal ở đây */}
      <MediaPickerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelect={handleSelect}
      />
    </div>
  );
}
