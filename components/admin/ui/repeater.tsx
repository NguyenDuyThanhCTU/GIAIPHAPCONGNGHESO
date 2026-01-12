"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

interface RepeaterProps {
  label: string;
  name: string; // Tên key trong DB
  initialData?: string; // Dữ liệu JSON cũ
  fields: { key: string; label: string; placeholder?: string }[];
}

export function Repeater({ label, name, initialData, fields }: RepeaterProps) {
  const [items, setItems] = useState<any[]>([]);

  // Parse JSON khi load
  useEffect(() => {
    try {
      if (initialData) {
        setItems(JSON.parse(initialData));
      }
    } catch (e) {
      setItems([]);
    }
  }, [initialData]);

  const addItem = () => {
    setItems([...items, {}]);
  };

  const removeItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const handleChange = (index: number, key: string, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [key]: value };
    setItems(newItems);
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>

      {/* Input ẩn để gửi dữ liệu JSON lên Server */}
      <input type="hidden" name={name} value={JSON.stringify(items)} />

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex gap-2 items-start bg-gray-50 p-3 rounded-md border border-gray-200"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
              {fields.map((field) => (
                <div key={field.key}>
                  <input
                    type="text"
                    placeholder={field.placeholder || field.label}
                    value={item[field.key] || ""}
                    onChange={(e) =>
                      handleChange(index, field.key, e.target.value)
                    }
                    className="block w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="p-2 text-red-500 hover:bg-red-100 rounded-md"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addItem}
        className="mt-3 flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
      >
        <Plus className="w-4 h-4" />
        Thêm dòng
      </button>
    </div>
  );
}
