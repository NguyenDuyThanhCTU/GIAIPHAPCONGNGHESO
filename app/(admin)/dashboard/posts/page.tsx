import { getPosts } from "@/actions/posts";
import { PostTable } from "@/components/admin/posts/post-table";
import { Newspaper } from "lucide-react";

export const metadata = { title: "Quản lý Bài viết" };

export default async function PostsPage({
  searchParams,
}: {
  searchParams: { page?: string; query?: string };
}) {
  const page = Number(searchParams.page) || 1;
  const query = searchParams.query || "";

  const { posts, totalPages } = await getPosts({ page, query });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Newspaper className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Tất cả bài viết
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý tin tức, blog và các bài viết chia sẻ kiến thức.
          </p>
        </div>
      </div>

      <PostTable posts={posts} totalPages={totalPages} currentPage={page} />
    </div>
  );
}
