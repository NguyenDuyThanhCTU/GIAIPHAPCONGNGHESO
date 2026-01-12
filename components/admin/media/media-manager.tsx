"use client";

import { useState, useEffect, useRef } from "react";
import { uploadFile, deleteFile, getMediaLibrary } from "@/actions/media";
import {
  Search,
  Upload,
  Trash2,
  Copy,
  FileIcon,
  Loader2,
  X,
  HardDrive,
  Video,
} from "lucide-react";

// --- Types ---
interface MediaFile {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: Date | string;
  user?: {
    name: string | null;
    email: string | null;
  } | null;
}

interface MediaManagerProps {
  initialFiles: MediaFile[];
  totalFiles: number;
  initialPage: number;
  initialUsage: number; // Dung lượng đã dùng
  initialLimit: number; // Giới hạn
}

// Helper format dung lượng
const formatSize = (bytes: number) => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export function MediaManager({
  initialFiles,
  totalFiles,
  initialPage,
  initialUsage,
  initialLimit,
}: MediaManagerProps) {
  // --- Initialize State with Props ---
  const [files, setFiles] = useState<MediaFile[]>(initialFiles);
  const [usage, setUsage] = useState({
    used: initialUsage,
    limit: initialLimit,
    total: totalFiles,
  });

  // Loading mặc định là false vì đã có data từ server
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  // State Filter & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(initialPage);
  const LIMIT = 24;

  // State xem chi tiết
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);

  // Ref để tránh fetch lại data lần đầu tiên (vì đã có initialData)
  const isFirstRender = useRef(true);

  // Load Data (Client Side Fetching)
  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getMediaLibrary(page, LIMIT, "all", searchTerm);
      setFiles(res.files as MediaFile[]);
      setUsage({ used: res.usage, limit: res.limit, total: res.total });
    } catch (error) {
      console.error("Failed to load media:", error);
    } finally {
      setLoading(false);
    }
  };

  // Effect reload khi page hoặc search đổi
  useEffect(() => {
    // Bỏ qua lần render đầu tiên nếu không có search (vì đã dùng initialData)
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Debounce search
    const timeoutId = setTimeout(() => {
      loadData();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [page, searchTerm]);

  // Xử lý Upload
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("File quá lớn! Vui lòng chọn file dưới 10MB.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await uploadFile(formData);
    if (res.success) {
      // Sau khi upload xong thì reload lại data mới nhất
      await loadData();
    } else {
      alert(res.message);
    }
    setUploading(false);
    e.target.value = "";
  };

  // Xử lý Xóa
  const handleDelete = async (id: string) => {
    if (confirm("Bạn có chắc muốn xóa vĩnh viễn file này?")) {
      const res = await deleteFile(id);
      if (res.success) {
        setSelectedFile(null);
        await loadData();
      } else {
        alert("Xóa thất bại: " + res.message);
      }
    }
  };

  // Copy Link
  const copyLink = (url: string) => {
    const fullUrl = url.startsWith("http") ? url : window.location.origin + url;
    navigator.clipboard.writeText(fullUrl);
    alert("Đã sao chép đường dẫn!");
  };

  const percentUsed = usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0;
  const totalPages = Math.ceil(usage.total / LIMIT);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      {/* 1. TOOLBAR */}
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm file..."
            className="pl-9 w-full h-9 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Dung lượng bar */}
          <div className="hidden md:flex flex-col w-40">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>{formatSize(usage.used)}</span>
              <span>{formatSize(usage.limit)}</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  percentUsed > 90 ? "bg-red-500" : "bg-indigo-500"
                }`}
                style={{ width: `${Math.min(percentUsed, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Nút Upload */}
          <label
            className={`flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 cursor-pointer shadow-sm transition-all ${
              uploading ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {uploading ? "Đang tải..." : "Tải lên"}
            <input
              type="file"
              className="hidden"
              onChange={handleUpload}
              accept="image/*,video/*,application/pdf"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {/* 2. FILE GRID */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <Loader2 className="w-10 h-10 animate-spin mb-2" />
            <p>Đang tải dữ liệu...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <HardDrive className="w-12 h-12 mb-4 opacity-50" />
            <p>Chưa có file nào. Hãy tải lên ngay!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="group relative aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden cursor-pointer hover:shadow-md hover:border-indigo-400 transition-all"
                onClick={() => setSelectedFile(file)}
              >
                {file.mimeType?.startsWith("image") ? (
                  <img
                    src={file.url}
                    alt={file.filename}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : file.mimeType?.startsWith("video") ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white">
                    <Video className="w-8 h-8 mb-2" />
                    <span className="text-[10px]">VIDEO</span>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gray-100">
                    <FileIcon className="w-8 h-8 mb-2" />
                    <span className="text-[10px] uppercase font-bold px-2 truncate max-w-full">
                      {file.filename.split(".").pop()}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2 pt-6 text-white text-xs truncate opacity-0 group-hover:opacity-100 transition-opacity">
                  {file.filename}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. PAGINATION */}
      {totalPages > 1 && (
        <div className="p-3 border-t border-gray-200 bg-white flex justify-center gap-2 items-center">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border border-gray-300 rounded text-xs sm:text-sm disabled:opacity-50 hover:bg-gray-50 transition-colors"
          >
            Trước
          </button>
          <span className="px-3 py-1 text-xs sm:text-sm text-gray-600">
            Trang {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border border-gray-300 rounded text-xs sm:text-sm disabled:opacity-50 hover:bg-gray-50 transition-colors"
          >
            Sau
          </button>
        </div>
      )}

      {/* 4. MODAL CHI TIẾT FILE */}
      {selectedFile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedFile(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-4xl w-full h-[80vh] flex flex-col md:flex-row overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 bg-gray-100 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-200 relative">
              {selectedFile.mimeType?.startsWith("image") ? (
                <img
                  src={selectedFile.url}
                  alt=""
                  className="max-w-full max-h-full object-contain shadow-lg rounded"
                />
              ) : selectedFile.mimeType?.startsWith("video") ? (
                <video
                  src={selectedFile.url}
                  controls
                  className="max-w-full max-h-full shadow-lg rounded"
                />
              ) : (
                <FileIcon className="w-32 h-32 text-gray-400" />
              )}
            </div>

            <div className="w-full md:w-80 p-6 bg-white flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <h3
                  className="font-bold text-lg text-gray-900 truncate pr-4"
                  title={selectedFile.filename}
                >
                  {selectedFile.filename}
                </h3>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-gray-600 flex-1 overflow-y-auto">
                {/* ... (Các thông tin chi tiết giữ nguyên) ... */}
                <div>
                  <span className="block font-medium text-gray-900 mb-1">
                    Loại file
                  </span>
                  <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-mono uppercase">
                    {selectedFile.mimeType}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-gray-900 mb-1">
                    Kích thước
                  </span>
                  <span className="font-mono">
                    {formatSize(selectedFile.size)}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-gray-900 mb-1">
                    Đường dẫn
                  </span>
                  <div className="flex gap-2">
                    <input
                      readOnly
                      value={selectedFile.url}
                      className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs bg-gray-50 text-gray-500 focus:outline-none"
                    />
                    <button
                      onClick={() => copyLink(selectedFile.url)}
                      className="p-1.5 border border-gray-300 rounded hover:bg-gray-100"
                      title="Copy"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <button
                  onClick={() => handleDelete(selectedFile.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-md hover:bg-red-50 font-medium transition-colors"
                >
                  <Trash2 className="w-4 h-4" /> Xóa vĩnh viễn
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
