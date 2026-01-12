import { getCategoriesSelect } from "@/actions/posts";
import { getTags } from "@/actions/tags"; // Import hàm lấy tags
import { PostForm } from "@/components/admin/posts/post-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CategoryManagerProps, TagManagerProps } from "@types";

export const metadata = { title: "Viết bài mới" };

export default async function CreatePostPage() {
  const categories: CategoryManagerProps[] = await getCategoriesSelect();
  const tags: TagManagerProps[] = await getTags(); // Lấy danh sách tags

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/posts"
          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Viết bài mới
          </h2>
          <p className="text-sm text-gray-500">
            Tạo nội dung mới cho blog của bạn.
          </p>
        </div>
      </div>

      <PostForm categories={categories} tags={tags} />
    </div>
  );
}
