import { getCategoriesSelect, getPostById } from "@/actions/posts";
import { getTags } from "@/actions/tags";
import { PostForm } from "@/components/admin/posts/post-form";
import { PenTool, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata = { title: "Chỉnh sửa bài viết" };

interface EditPostPageProps {
  params: { id: string };
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  // 1. Lấy ID từ URL
  const { id } = params;

  // 2. Fetch dữ liệu song song (Parallel Data Fetching) để tối ưu tốc độ
  const [post, categories, tags] = await Promise.all([
    getPostById(id), // Lấy bài viết hiện tại
    getCategoriesSelect(), // Lấy danh sách chuyên mục
    getTags(), // Lấy danh sách tags
  ]);

  // 3. Nếu không tìm thấy bài viết -> Trả về trang 404
  if (!post) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/posts"
          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Chỉnh sửa bài viết
          </h2>
          <p className="text-sm text-gray-500">
            Cập nhật nội dung cho bài viết:{" "}
            <span className="font-semibold text-indigo-600">{post.title}</span>
          </p>
        </div>
      </div>

      {/* FORM (Tái sử dụng PostForm) */}
      <PostForm categories={categories} tags={tags} initialData={post} />
    </div>
  );
}
