import { getTags } from "@/actions/tags";
import { TagManager } from "@/components/admin/posts/tag-manager";
import { TagManagerProps } from "@types";
import { Hash } from "lucide-react";

export const metadata = { title: "Quản lý Thẻ bài viết" };

export default async function TagsPage() {
  const tags: TagManagerProps[] = await getTags();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Hash className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Thẻ bài viết (Tags)
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý các từ khóa để phân loại bài viết.
          </p>
        </div>
      </div>

      <TagManager initialTags={tags} />
    </div>
  );
}
