"use client";

import { uploadFile } from "@/actions/media"; // Dùng lại action upload cũ
import { useState, useTransition } from "react";
import { X, UploadCloud, Image as ImageIcon, Loader2 } from "lucide-react";

interface MultiImageUploaderProps {
  defaultValue?: string[]; // Danh sách URL ảnh cũ (nếu sửa)
  name: string; // Tên field input hidden
  label?: string;
}

export function MultiImageUploader({
  defaultValue = [],
  name,
  label,
}: MultiImageUploaderProps) {
  const [urls, setUrls] = useState<string[]>(defaultValue);
  const [isUploading, startTransition] = useTransition();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    startTransition(async () => {
      // Upload từng file một (Parallel)
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        const res = await uploadFile(formData);
        return res.success ? res.data.url : null;
      });

      const results = await Promise.all(uploadPromises);
      const newUrls = results.filter((url) => url !== null) as string[];
      setUrls((prev) => [...prev, ...newUrls]);
    });
  };

  const removeImage = (indexToRemove: number) => {
    setUrls((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Input hidden chứa dữ liệu JSON để gửi form */}
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      {/* Grid hiển thị ảnh */}
      {urls.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-2">
          {urls.map((url, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-md border border-gray-200 overflow-hidden group"
            >
              <img
                src={url}
                alt="Gallery"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Nút Upload */}
      <div className="flex items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
            ) : (
              <UploadCloud className="w-6 h-6 text-gray-400 mb-1" />
            )}
            <p className="text-xs text-gray-500">
              <span className="font-semibold">Click để tải lên</span> (Nhiều
              ảnh)
            </p>
          </div>
          <input
            type="file"
            className="hidden"
            multiple // Cho phép chọn nhiều file
            accept="image/*"
            onChange={handleUpload}
            disabled={isUploading}
          />
        </label>
      </div>
    </div>
  );
}
