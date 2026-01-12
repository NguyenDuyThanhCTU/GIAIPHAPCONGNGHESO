import { getReviews } from "@/actions/reviews";
import { ReviewTable } from "@/components/admin/feedback/review-table";
import { Star } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Đánh giá sản phẩm" };

type Props = {
  searchParams: { page?: string; status?: string };
};

export default async function ReviewsPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const status = searchParams.status || "ALL";

  const { reviews, totalPages } = await getReviews({ page, status });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Đánh giá sản phẩm
            </h2>
            <p className="text-sm text-gray-500">
              Quản lý các nhận xét từ khách hàng.
            </p>
          </div>
        </div>

        {/* BỘ LỌC TRẠNG THÁI */}
        <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
          <Link
            href="/dashboard/feedback/reviews?status=ALL"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "ALL"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Tất cả
          </Link>
          <Link
            href="/dashboard/feedback/reviews?status=PENDING"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "PENDING"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Chờ duyệt
          </Link>
          <Link
            href="/dashboard/feedback/reviews?status=APPROVED"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "APPROVED"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Đã duyệt
          </Link>
        </div>
      </div>

      <ReviewTable
        reviews={reviews}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
