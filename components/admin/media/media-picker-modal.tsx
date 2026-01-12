"use client";

import { useState, useEffect } from "react";

import { Loader2, Trash2, Cloud } from "lucide-react";
import { getMediaLibrary, uploadFile, deleteFile } from "@/actions/media";
import { Modal } from "../ui/modal";

interface MediaPickerProps {
  onSelect: (url: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function MediaPickerModal({
  onSelect,
  isOpen,
  onClose,
}: MediaPickerProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "library">("library");
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [usage, setUsage] = useState({ used: 0, limit: 0 });
  const [uploading, setUploading] = useState(false);

  // Load thư viện ảnh khi mở Modal
  useEffect(() => {
    if (isOpen && activeTab === "library") {
      fetchLibrary();
    }
  }, [isOpen, activeTab]);

  const fetchLibrary = async () => {
    setLoading(true);
    const res = await getMediaLibrary();
    setFiles(res.files);
    setUsage({ used: res.usage, limit: res.limit });
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await uploadFile(formData);
    if (res.success) {
      // Upload xong thì chọn luôn và đóng modal
      onSelect(res.data.url);
      onClose();
    } else {
      alert(res.message);
    }
    setUploading(false);
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm("Bạn có chắc muốn xóa vĩnh viễn file này?")) {
      await deleteFile(id);
      fetchLibrary(); // Reload lại
    }
  };

  // Format bytes ra MB/GB
  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const percentUsed = usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quản lý hình ảnh">
      <div className="flex flex-col h-[500px]">
        {/* TABS */}
        <div className="flex border-b border-gray-200 mb-4">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "library"
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("library")}
          >
            Thư viện của tôi
          </button>
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === "upload"
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("upload")}
          >
            Tải lên từ máy tính
          </button>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {/* TAB 1: LIBRARY */}
          {activeTab === "library" && (
            <div className="space-y-4">
              {/* Storage Bar */}
              <div className="bg-gray-50 p-3 rounded-md border border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>
                  Đã dùng: <b>{formatSize(usage.used)}</b> /{" "}
                  {formatSize(usage.limit)}
                </span>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      percentUsed > 90 ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${percentUsed}%` }}
                  ></div>
                </div>
              </div>

              {loading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-indigo-600" />
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="group relative aspect-square border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:border-indigo-500 transition-all"
                      onClick={() => {
                        onSelect(file.url);
                        onClose();
                      }}
                    >
                      {file.mimeType?.startsWith("image") ? (
                        <img
                          src={file.url}
                          alt={file.filename}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                          <span className="text-xs uppercase">
                            {file.mimeType?.split("/")[1]}
                          </span>
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <span className="text-white text-xs bg-indigo-600 px-2 py-1 rounded-full">
                          Chọn
                        </span>
                        <button
                          onClick={(e) => handleDelete(e, file.id)}
                          className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {files.length === 0 && (
                    <p className="col-span-4 text-center text-gray-400 py-10">
                      Chưa có file nào.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: UPLOAD */}
          {activeTab === "upload" && (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
              {uploading ? (
                <div className="text-center">
                  <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Đang tải lên...</p>
                </div>
              ) : (
                <>
                  <Cloud className="w-12 h-12 text-gray-400 mb-4" />
                  <p className="text-gray-600 font-medium mb-2">
                    Kéo thả hoặc chọn file từ máy tính
                  </p>
                  <p className="text-xs text-gray-400 mb-6">
                    Hỗ trợ JPG, PNG, WEBP, PDF (Max: 5MB)
                  </p>
                  <label className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer hover:bg-indigo-700">
                    Chọn File
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleUpload}
                      accept="image/*"
                    />
                  </label>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
