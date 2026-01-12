"use client";

import { useState, useEffect, useRef } from "react";
import { Check, ChevronsUpDown, X } from "lucide-react";

interface Tag {
  id: string;
  name: string;
}

interface TagSelectProps {
  allTags: Tag[];
  selectedTagIds: string[];
  onChange: (ids: string[]) => void;
}

export function TagSelect({
  allTags,
  selectedTagIds,
  onChange,
}: TagSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Lọc danh sách tag dựa trên từ khóa tìm kiếm
  const filteredTags =
    query === ""
      ? allTags
      : allTags.filter((tag) =>
          tag.name.toLowerCase().includes(query.toLowerCase())
        );

  // Xử lý click ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      onChange(selectedTagIds.filter((id) => id !== tagId));
    } else {
      onChange([...selectedTagIds, tagId]);
    }
  };

  const removeTag = (tagId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selectedTagIds.filter((id) => id !== tagId));
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Input Fake để hiển thị select */}
      <div
        className="w-full min-h-[42px] px-3 py-2 border border-gray-300 rounded-md bg-white cursor-text flex flex-wrap gap-2 items-center focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500"
        onClick={() => setOpen(true)}
      >
        {selectedTagIds.map((id) => {
          const tag = allTags.find((t) => t.id === id);
          if (!tag) return null;
          return (
            <span
              key={id}
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800"
            >
              {tag.name}
              <button
                type="button"
                onClick={(e) => removeTag(id, e)}
                className="ml-1 text-indigo-500 hover:text-indigo-700"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          );
        })}

        <input
          type="text"
          className="flex-1 outline-none bg-transparent min-w-[80px] text-sm"
          placeholder={selectedTagIds.length === 0 ? "Chọn thẻ..." : ""}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
        />
        <ChevronsUpDown className="w-4 h-4 text-gray-400" />
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {filteredTags === undefined || filteredTags.length === 0 ? (
            <div className="cursor-default select-none relative py-2 px-4 text-gray-700">
              Không tìm thấy thẻ nào.
            </div>
          ) : (
            filteredTags.map((tag) => (
              <div
                key={tag.id}
                className={`cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-indigo-50 ${
                  selectedTagIds.includes(tag.id)
                    ? "bg-indigo-50 text-indigo-900"
                    : "text-gray-900"
                }`}
                onClick={() => toggleTag(tag.id)}
              >
                <span
                  className={`block truncate ${
                    selectedTagIds.includes(tag.id)
                      ? "font-semibold"
                      : "font-normal"
                  }`}
                >
                  {tag.name}
                </span>

                {selectedTagIds.includes(tag.id) && (
                  <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600">
                    <Check className="w-4 h-4" />
                  </span>
                )}
              </div>
            ))
          )}
          {query !== "" && filteredTags.length === 0 && (
            <div className="border-t border-gray-100 pt-1">
              <p className="px-4 py-2 text-xs text-gray-500">
                * Vào mục{" "}
                <a
                  href="/dashboard/posts/tags"
                  className="text-indigo-600 underline"
                >
                  Quản lý Thẻ
                </a>{" "}
                để tạo mới.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
