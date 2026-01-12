import { getCategories } from "@/actions/categories";
import { CategoryManager } from "@/components/admin/posts/category-manager";
import { CategoryManagerProps } from "@types";
import { FolderOpen } from "lucide-react";

export const metadata = { title: "Chuyên mục Tin tức" };

export default async function CategoriesPage() {
  const categories: CategoryManagerProps[] = await getCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <FolderOpen className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Chuyên mục Tin tức
          </h2>
          <p className="text-sm text-gray-500">
            Phân loại nội dung bài viết thành các nhóm chủ đề.
          </p>
        </div>
      </div>

      <CategoryManager initialData={categories} />
    </div>
  );
}
