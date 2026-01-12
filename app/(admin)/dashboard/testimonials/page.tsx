import { getTestimonials } from "@/actions/testimonials";
import { TestimonialManager } from "@/components/admin/testimonials/testimonial-manager";
import { TestimonialProps } from "@types";
import { MessageSquareQuote } from "lucide-react";

export const metadata = { title: "Khách hàng nhận xét" };

export default async function TestimonialsPage() {
  const data: TestimonialProps[] = await getTestimonials();

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <MessageSquareQuote className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Khách hàng nhận xét
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý ý kiến đánh giá (Testimonials) để hiển thị trên trang chủ.
          </p>
        </div>
      </div>

      <TestimonialManager initialData={data} />
    </div>
  );
}
