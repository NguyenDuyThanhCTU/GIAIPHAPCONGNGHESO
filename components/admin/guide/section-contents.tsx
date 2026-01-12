// components/admin/guide/section-contents.tsx
"use client";
import {
  LogOut,
  Phone,
  PackageCheck,
  CheckCircle2,
  Printer,
  AlertTriangle,
  Truck,
  RefreshCcw,
  Package,
  Layers,
  Image,
  Save,
  User,
  Menu,
  Users,
  Star,
  MessageCircle,
  ShieldAlert,
  Heart,
  Frown,
  UserCheck,
  Ticket,
  Zap,
  BadgePercent,
  Clock,
  TrendingUp,
  AlertCircle,
  FileText,
  Layout,
  PenTool,
  Search,
  Eye,
  Globe,
  Database,
  Trash2,
  Unlink,
  Info,
} from "lucide-react";
import React from "react";

// 1. Component Hướng dẫn Tổng quan
export function GuideOverview() {
  return (
    <div className="space-y-8">
      {/* Intro */}
      <p className="text-lg text-gray-800">
        Chào mừng bạn đến với <strong>Hệ thống Quản trị (Admin Panel)</strong>.
        Hãy tưởng tượng đây là "trung tâm điều khiển" của cửa hàng, nơi bạn có
        thể theo dõi mọi hoạt động mua bán, quản lý kho hàng và chăm sóc khách
        hàng chỉ trên một màn hình.
      </p>

      {/* Phần A: Đăng nhập */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          A. Cách truy cập hệ thống
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>
            <strong>Bước 1:</strong> Mở trình duyệt web (Chrome, Cốc Cốc,
            Safari) và truy cập đường dẫn:{" "}
            <code className="bg-gray-100 px-2 py-1 rounded text-pink-600 font-mono">
              /admin
            </code>
          </li>
          <li>
            <strong>Bước 2:</strong> Nhập <strong>Email</strong> và{" "}
            <strong>Mật khẩu</strong> đã được cấp.
            <br />
            <span className="text-sm text-gray-500 italic">
              (Nếu quên mật khẩu, hãy liên hệ bộ phận kỹ thuật để được cấp lại,
              tránh nhập sai quá 5 lần sẽ bị khóa tài khoản).
            </span>
          </li>
          <li>
            <strong>Bước 3:</strong> Nhấn nút <strong>Đăng nhập</strong>. Nếu
            thành công, bạn sẽ được chuyển đến trang "Bảng điều khiển".
          </li>
        </ul>
      </div>

      {/* Phần B: Giải thích giao diện */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          B. Làm quen với giao diện chính
        </h3>
        <p>Màn hình quản trị được chia làm 3 khu vực chính:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            <div className="flex items-center gap-2 mb-2 font-bold text-gray-800">
              <Menu className="w-4 h-4" /> 1. Menu bên trái (Thanh điều hướng)
            </div>
            <p className="text-sm">
              Đây là nơi chứa tất cả các chức năng. Bạn muốn làm gì thì bấm vào
              mục tương ứng (VD: Muốn xem đơn hàng thì bấm vào mục "Đơn hàng").
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded border border-gray-200">
            <div className="flex items-center gap-2 mb-2 font-bold text-gray-800">
              <User className="w-4 h-4" /> 2. Góc trên bên phải (Tài khoản)
            </div>
            <p className="text-sm">
              Nơi hiển thị tên của bạn. Bấm vào đây để{" "}
              <strong>Đăng xuất</strong> khi không sử dụng máy tính nữa.
            </p>
          </div>
        </div>
      </div>

      {/* Phần C: Bảng điều khiển */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          C. Bảng điều khiển (Dashboard)
        </h3>
        <p>
          Ngay khi đăng nhập, bạn sẽ thấy các con số thống kê. Ý nghĩa của chúng
          là:
        </p>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold mt-1">
              DOANH THU
            </span>
            <span>
              Tổng số tiền bán được. Biểu đồ bên cạnh sẽ cho bạn biết doanh thu
              đang tăng hay giảm so với các ngày trước.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold mt-1">
              ĐƠN HÀNG
            </span>
            <span>
              Tổng số đơn khách đã đặt. Hãy chú ý mục{" "}
              <strong>"Đơn hàng mới nhất"</strong> ở bên dưới để xử lý kịp thời,
              tránh để khách chờ lâu.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-bold mt-1">
              KHÁCH ONLINE
            </span>
            <span>
              Số người đang xem trang web ngay lúc này. Nếu số này cao đột biến,
              có thể chương trình khuyến mãi của bạn đang hoạt động tốt.
            </span>
          </li>
        </ul>
      </div>

      {/* Mẹo nhỏ */}
      <div className="bg-blue-50 p-5 rounded-lg border border-blue-100 flex gap-4">
        <span className="text-2xl">💡</span>
        <div className="space-y-2">
          <h4 className="font-bold text-blue-900">Mẹo cho người mới:</h4>
          <p className="text-sm text-blue-800">
            Mỗi buổi sáng, công việc đầu tiên bạn nên làm là: <br />
            1. Vào mục <strong>Tổng quan</strong> xem có đơn hàng nào bị sót từ
            đêm qua không.
            <br />
            2. Vào mục <strong>Phản hồi</strong> xem khách có hỏi gì không để
            trả lời ngay.
          </p>
        </div>
      </div>

      {/* Phần D: Đăng xuất */}
      <div className="space-y-2 pt-4 border-t border-gray-100">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <LogOut className="w-4 h-4 text-red-500" /> An toàn tài khoản
        </h3>
        <p className="text-gray-600 text-sm">
          Luôn nhớ nhấn <strong>Đăng xuất</strong> nếu bạn sử dụng máy tính công
          cộng hoặc máy tính của người khác để tránh bị lộ dữ liệu kinh doanh.
        </p>
      </div>
    </div>
  );
}

// 2. Component Hướng dẫn Sản phẩm
export function GuideProduct() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Đây là nơi bạn tạo ra "kệ hàng online". Một sản phẩm được đăng đầy đủ
        thông tin, hình ảnh đẹp sẽ giúp khách hàng tin tưởng và dễ dàng chốt đơn
        hơn.
      </p>

      {/* Phần A: Phân biệt loại sản phẩm */}
      <div className="bg-indigo-50 p-5 rounded-lg border border-indigo-100">
        <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
          <Package className="w-5 h-5" />
          A. Phân biệt 2 loại sản phẩm
        </h3>
        <p className="text-gray-700 mb-4">
          Trước khi thêm mới, bạn cần xác định sản phẩm mình định bán thuộc loại
          nào:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded border border-indigo-100 shadow-sm">
            <strong className="text-indigo-600 block mb-1">
              1. Sản phẩm đơn (Simple)
            </strong>
            <p className="text-sm text-gray-600">
              Là sản phẩm chỉ có 1 phiên bản duy nhất.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              Ví dụ: Một cái túi xách chỉ có 1 màu, Một quyển sách, Một cái nồi
              cơm điện.
            </p>
          </div>
          <div className="bg-white p-4 rounded border border-indigo-100 shadow-sm">
            <strong className="text-purple-600 block mb-1">
              2. Sản phẩm biến thể (Variable)
            </strong>
            <p className="text-sm text-gray-600">
              Là sản phẩm có nhiều lựa chọn khác nhau về Màu sắc hoặc Kích
              thước.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              Ví dụ: Áo thun (có màu Đỏ/Xanh, size M/L), Giày (có size
              39/40/41).
            </p>
          </div>
        </div>
      </div>

      {/* Phần B: Các bước nhập liệu */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          B. Các bước thêm sản phẩm mới
        </h3>

        <div className="space-y-6">
          {/* Bước 1 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
              1
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Thông tin cơ bản</h4>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-700 text-sm">
                <li>
                  <strong>Tên sản phẩm:</strong> Đặt tên rõ ràng, kèm theo đặc
                  điểm nổi bật. <br />
                  <span className="text-gray-500 italic">
                    Tốt: "Áo Thun Cotton Thấm Hút Mồ Hôi" - Không tốt: "Áo thun
                    01"
                  </span>
                  .
                </li>
                <li>
                  <strong>SKU (Mã sản phẩm):</strong> Mã để bạn quản lý kho nội
                  bộ. Nếu không nhập, hệ thống sẽ để trống.
                </li>
                <li>
                  <strong>Giá bán & Giá khuyến mãi:</strong> Web sẽ gạch chéo
                  "Giá bán" và hiển thị to "Giá khuyến mãi" để thu hút khách.
                </li>
              </ul>
            </div>
          </div>

          {/* Bước 2 */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
              2
            </div>
            <div>
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                Hình ảnh <Image className="w-4 h-4 text-gray-400" />
              </h4>
              <p className="text-sm text-gray-700 mt-1">
                Bấm "Chọn ảnh" để tải lên.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-700 text-sm">
                <li>
                  <strong>Ảnh đại diện:</strong> Là ảnh đầu tiên, khách sẽ nhìn
                  thấy ảnh này ở trang chủ.
                </li>
                <li>
                  <strong>Thư viện ảnh (Gallery):</strong> Các ảnh góc cạnh
                  khác. Nên đăng từ 3-5 ảnh để khách dễ hình dung.
                </li>
                <li>
                  <span className="text-red-500">Lưu ý:</span> Nên dùng ảnh
                  vuông hoặc ảnh chữ nhật đứng để hiển thị đẹp nhất trên điện
                  thoại.
                </li>
              </ul>
            </div>
          </div>

          {/* Bước 3 (Quan trọng) */}
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
              3
            </div>
            <div>
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                Cấu hình Biến thể (Chỉ dành cho quần áo, giày dép...){" "}
                <Layers className="w-4 h-4 text-gray-400" />
              </h4>
              <p className="text-sm text-gray-700 mt-1">
                Nếu bạn bán sản phẩm có nhiều Size/Màu, hãy kéo xuống phần{" "}
                <strong>"Thuộc tính & Biến thể"</strong>:
              </p>
              <div className="mt-3 bg-gray-50 p-4 rounded border border-gray-200 text-sm">
                <ol className="list-decimal pl-5 space-y-2">
                  <li>
                    Chọn loại thuộc tính (Ví dụ: chọn <strong>Màu sắc</strong>).
                  </li>
                  <li>
                    Chọn các giá trị (Ví dụ: tích chọn <strong>Đỏ</strong>,{" "}
                    <strong>Xanh</strong>).
                  </li>
                  <li>
                    Bấm nút <strong>"Tạo biến thể"</strong>.
                  </li>
                  <li>
                    Hệ thống sẽ sinh ra danh sách bên dưới (VD: Áo Đỏ, Áo Xanh).
                    Lúc này bạn cần nhập <strong>Số lượng tồn kho</strong> cho
                    từng màu.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phần C: Trạng thái */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3 flex items-center gap-2">
          C. Hoàn tất & Đăng bán <Save className="w-5 h-5 text-gray-400" />
        </h3>
        <p className="text-gray-700">
          Ở góc trên bên phải màn hình có mục "Trạng thái":
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <li className="border p-3 rounded bg-gray-50">
            <div className="font-bold text-gray-600 mb-1">Bản nháp (Draft)</div>
            <div className="text-sm text-gray-500">
              Sản phẩm được lưu lại nhưng <strong>chưa hiện lên web</strong>.
              Dùng khi bạn chưa viết xong nội dung.
            </div>
          </li>
          <li className="border p-3 rounded bg-green-50 border-green-200">
            <div className="font-bold text-green-700 mb-1">
              Hoạt động (Active)
            </div>
            <div className="text-sm text-green-800">
              Sản phẩm sẽ <strong>hiện ngay lập tức</strong> lên trang chủ để
              khách mua hàng.
            </div>
          </li>
        </ul>
      </div>

      {/* Cảnh báo xóa */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 flex gap-3 text-sm text-yellow-800">
        <AlertCircle className="w-5 h-5 flex-shrink-0" />
        <p>
          <strong>Lưu ý quan trọng:</strong> Nếu bạn xóa một sản phẩm, toàn bộ
          thống kê doanh thu và đơn hàng liên quan đến sản phẩm đó trong quá khứ
          vẫn được giữ lại, nhưng khách hàng sẽ không tìm thấy sản phẩm đó nữa.
        </p>
      </div>
    </div>
  );
}

// 3. Component Hướng dẫn Đơn hàng
export function GuideOrder() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Đây là nơi bạn theo dõi dòng tiền và hàng hóa. Quy trình xử lý đơn hàng
        trên hệ thống được thiết kế để khớp với thực tế bán hàng online tại Việt
        Nam.
      </p>

      {/* Phần A: Quy trình 3 bước chuẩn */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          A. Quy trình xử lý đơn hàng chuẩn (3 Bước)
        </h3>

        <div className="grid gap-6 md:grid-cols-1">
          {/* BƯỚC 1 */}
          <div className="bg-white border border-yellow-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-yellow-100 text-yellow-800 rounded-bl-xl font-bold text-xs">
              BƯỚC 1
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900">
                  Tiếp nhận & Xác nhận
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  Trạng thái:{" "}
                  <span className="text-yellow-600 font-medium">
                    Chờ xác nhận (Pending)
                  </span>
                </p>
                <ul className="text-sm text-gray-700 list-disc pl-4 space-y-1">
                  <li>Khi có đơn mới, nó sẽ hiện ở đây.</li>
                  <li>
                    Bạn nên gọi điện cho khách theo SĐT hiển thị để xác nhận:{" "}
                    <em>"Alo, có phải anh/chị đặt đơn hàng X không?"</em>.
                  </li>
                  <li>
                    Kiểm tra địa chỉ xem có đầy đủ Số nhà, Phường/Xã không để
                    tránh bị hoàn hàng.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* BƯỚC 2 */}
          <div className="bg-white border border-blue-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-blue-100 text-blue-800 rounded-bl-xl font-bold text-xs">
              BƯỚC 2
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <PackageCheck className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900">
                  Đóng gói & Giao vận
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  Trạng thái:{" "}
                  <span className="text-blue-600 font-medium">
                    Đang xử lý / Đang giao
                  </span>
                </p>
                <ul className="text-sm text-gray-700 list-disc pl-4 space-y-1">
                  <li>
                    Sau khi đóng gói, bạn gửi hàng cho đơn vị vận chuyển (GHTK,
                    GHN, Viettel Post...).
                  </li>
                  <li>
                    Họ sẽ đưa bạn một <strong>Mã vận đơn</strong>.
                  </li>
                  <li>
                    Vào chi tiết đơn hàng, nhập mã này vào ô{" "}
                    <strong>"Tracking Code"</strong> và chuyển trạng thái sang{" "}
                    <strong>Đang giao hàng (Shipping)</strong>.
                  </li>
                  <li>
                    Khách hàng có thể dùng mã này để tự tra cứu hành trình.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* BƯỚC 3 */}
          <div className="bg-white border border-green-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-green-100 text-green-800 rounded-bl-xl font-bold text-xs">
              BƯỚC 3
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900">
                  Hoàn thành & Đối soát
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  Trạng thái:{" "}
                  <span className="text-green-600 font-medium">
                    Đã giao hàng (Delivered)
                  </span>
                </p>
                <ul className="text-sm text-gray-700 list-disc pl-4 space-y-1">
                  <li>Khi khách đã nhận hàng thành công.</li>
                  <li>
                    Nếu là thu hộ (COD): Khi tiền về tài khoản, hãy cập nhật
                    trạng thái thanh toán sang{" "}
                    <strong>Đã thanh toán (Paid)</strong> để ghi nhận doanh thu.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phần B: Tính năng nâng cao */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3">
          B. Các tính năng hữu ích khác
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* In hóa đơn */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Printer className="w-4 h-4" /> In hóa đơn
            </div>
            <p className="text-sm text-gray-600">
              Trong trang chi tiết đơn hàng, bấm nút{" "}
              <strong>"In hóa đơn"</strong> ở góc trên bên phải. Hệ thống sẽ tự
              tạo mẫu in khổ A4 chuyên nghiệp để bạn kẹp vào gói hàng gửi cho
              khách.
            </p>
          </div>

          {/* Giao hàng nhanh */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Truck className="w-4 h-4" /> Cập nhật Vận đơn nhanh
            </div>
            <p className="text-sm text-gray-600">
              Nếu bạn có nhiều đơn cần điền mã vận đơn, hãy vào menu{" "}
              <strong>Vận đơn & Giao hàng</strong>. Ở đó bạn có thể nhập mã vận
              đơn hàng loạt mà không cần vào chi tiết từng đơn.
            </p>
          </div>
        </div>
      </div>

      {/* Phần C: Xử lý sự cố (Hủy đơn) */}
      <div className="bg-red-50 p-5 rounded-lg border border-red-100">
        <h3 className="text-lg font-bold text-red-800 mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          C. Xử lý khi khách hủy đơn (Boom hàng)
        </h3>
        <p className="text-gray-700 mb-3 text-sm">
          Đôi khi khách đổi ý hoặc không nhận hàng. Hệ thống đã được lập trình
          thông minh để xử lý tồn kho:
        </p>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2 items-start">
            <RefreshCcw className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
            <span>
              Khi bạn chuyển trạng thái sang <strong>Đã hủy (Cancelled)</strong>{" "}
              hoặc <strong>Trả hàng (Returned)</strong>: Hệ thống sẽ tự động{" "}
              <strong>cộng lại số lượng sản phẩm</strong> vào kho hàng để bạn có
              thể bán cho người khác.
            </span>
          </li>
          <li className="flex gap-2 items-start">
            <RefreshCcw className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
            <span>
              Ngược lại, nếu bạn lỡ tay hủy nhầm và khôi phục lại đơn hàng: Hệ
              thống sẽ tự động <strong>trừ tồn kho</strong> lại.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

// 4. Component Hướng dẫn Khuyến mãi
export function GuideMarketing() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Khách hàng rất thích giảm giá. Đây là nơi bạn tạo ra các chương trình
        kích cầu để biến người xem hàng thành người mua hàng.
      </p>

      {/* Phần A: Mã giảm giá */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-pink-500 pl-3 flex items-center gap-2">
          A. Mã giảm giá (Coupon) <Ticket className="w-5 h-5 text-pink-500" />
        </h3>
        <p className="text-gray-700">
          Là đoạn mã ngắn (VD: <code>SALE10</code>, <code>FREESHIP</code>) mà
          khách hàng nhập vào khi thanh toán để được giảm tiền.
        </p>

        {/* Phân biệt 2 loại mã */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
            <strong className="text-pink-700 flex items-center gap-2 mb-2">
              <BadgePercent className="w-4 h-4" /> 1. Giảm theo Phần trăm (%)
            </strong>
            <p className="text-sm text-gray-600 mb-2">
              Giảm một tỉ lệ trên tổng đơn hàng.
            </p>
            <div className="bg-white p-2 rounded text-xs text-gray-500 border border-pink-200">
              <strong>Ví dụ:</strong> Giảm 10%. <br />
              Khách mua 1 triệu &rarr; Giảm 100k.
              <br />
              Khách mua 5 triệu &rarr; Giảm 500k.
            </div>
            <p className="text-xs mt-2 text-pink-600 font-medium">
              👉 Dùng cho đơn hàng giá trị lớn hoặc khách sỉ.
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <strong className="text-green-700 flex items-center gap-2 mb-2">
              <span className="font-bold text-lg">₫</span> 2. Giảm tiền cố định
              (VND)
            </strong>
            <p className="text-sm text-gray-600 mb-2">
              Trừ thẳng một số tiền cụ thể.
            </p>
            <div className="bg-white p-2 rounded text-xs text-gray-500 border border-green-200">
              <strong>Ví dụ:</strong> Giảm 50.000đ.
              <br />
              Bất kể mua bao nhiêu cũng chỉ giảm đúng 50k.
            </div>
            <p className="text-xs mt-2 text-green-600 font-medium">
              👉 Dùng để tặng khách mới (Voucher chào mừng).
            </p>
          </div>
        </div>

        {/* Các cài đặt quan trọng */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm">
          <h4 className="font-bold text-gray-900 mb-2">
            ⚠️ 3 Cài đặt "sống còn" phải nhớ:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>
              <strong>Giới hạn lượt dùng (Usage Limit):</strong> Chỉ cho phép
              100 người dùng đầu tiên. (Tránh việc mã bị chia sẻ tràn lan gây
              lỗ).
            </li>
            <li>
              <strong>Đơn tối thiểu (Min Order):</strong> Chỉ giảm giá nếu đơn
              trên 500k. (Khuyến khích khách mua nhiều hơn để được giảm).
            </li>
            <li>
              <strong>Hạn sử dụng:</strong> Mã sẽ tự động vô hiệu hóa sau ngày
              này.
            </li>
          </ul>
        </div>
      </div>

      {/* Phần B: Flash Sale */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-yellow-500 pl-3 flex items-center gap-2">
          B. Chương trình Flash Sale <Zap className="w-5 h-5 text-yellow-500" />
        </h3>
        <p className="text-gray-700">
          Là chương trình giảm giá sốc trong thời gian ngắn (có đồng hồ đếm
          ngược) để tạo cảm giác cấp bách (FOMO).
        </p>

        <div className="bg-yellow-50 p-5 rounded-lg border border-yellow-200">
          <h4 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" /> Cách thiết lập chiến dịch hiệu quả
          </h4>
          <ol className="list-decimal pl-5 space-y-3 text-sm text-gray-800">
            <li>
              <strong>Chọn khung giờ:</strong> Tạo chiến dịch (VD: 10/10 Siêu
              Sale) và chọn giờ bắt đầu - kết thúc.
            </li>
            <li>
              <strong>Chọn sản phẩm "mồi":</strong> Chọn những sản phẩm đang hot
              hoặc cần xả kho.
            </li>
            <li>
              <strong>Thiết lập giá & Số lượng:</strong>
              <ul className="mt-1 list-disc pl-4 text-gray-600">
                <li>Giá Sale phải thấp hơn giá bình thường.</li>
                <li>
                  <strong>Quan trọng:</strong> Hãy nhập số lượng giới hạn (VD:
                  Chỉ sale 10 cái). Khi bán hết 10 cái giá rẻ này, sản phẩm sẽ
                  tự động quay về giá gốc. Không lo bán hớ.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>

      {/* Phần C: Mẹo chiến lược */}
      <div className="bg-indigo-50 p-5 rounded-lg border border-indigo-100">
        <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          C. Khi nào dùng cái gì?
        </h3>
        <ul className="space-y-3 text-sm text-gray-700">
          <li className="flex gap-3">
            <span className="bg-white border border-indigo-200 px-2 py-1 rounded font-bold text-indigo-600 text-xs shrink-0 h-fit">
              Xả hàng tồn
            </span>
            <span>
              Dùng <strong>Flash Sale</strong>. Giảm giá sâu 30-50% trong 2
              tiếng để đẩy hàng đi nhanh.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="bg-white border border-indigo-200 px-2 py-1 rounded font-bold text-indigo-600 text-xs shrink-0 h-fit">
              Khách mới
            </span>
            <span>
              Dùng <strong>Coupon giảm tiền (Fixed)</strong>. Ví dụ: "Tặng bạn
              50k cho đơn đầu tiên". Khách sẽ cảm thấy như được tặng tiền mặt.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="bg-white border border-indigo-200 px-2 py-1 rounded font-bold text-indigo-600 text-xs shrink-0 h-fit">
              Tăng doanh thu
            </span>
            <span>
              Dùng <strong>Coupon theo % + Đơn tối thiểu</strong>. Ví dụ: "Giảm
              10% cho đơn từ 1 triệu". Khách sẽ cố mua thêm cho đủ 1 triệu.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

// 5. Component Hướng dẫn Bài viết
export function GuideBlog() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Viết bài không chỉ để cho khách đọc, mà còn là cách tốt nhất (và miễn
        phí) để khách hàng tìm thấy website của bạn trên Google.
      </p>

      {/* Phần A: Phân biệt Post và Page */}
      <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          A. Phân biệt "Bài viết" và "Trang đơn"
        </h3>
        <p className="text-gray-700 mb-4 text-sm">
          Trên menu quản trị có 2 mục dễ gây nhầm lẫn. Bạn hãy xem bảng so sánh
          này:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bài viết */}
          <div className="bg-white p-4 rounded border-l-4 border-blue-500 shadow-sm">
            <strong className="text-blue-700 flex items-center gap-2 text-lg mb-2">
              <FileText className="w-5 h-5" /> 1. Bài viết (Post)
            </strong>
            <p className="text-sm text-gray-600 mb-2">
              Là các tin tức cập nhật thường xuyên, có ngày tháng đăng.
            </p>
            <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
              <li>
                Dùng để viết: Tin khuyến mãi, Hướng dẫn sử dụng, Review sản
                phẩm, Kiến thức...
              </li>
              <li>Sẽ hiển thị ở mục "Tin tức" hoặc "Blog".</li>
              <li>Càng viết nhiều càng tốt.</li>
            </ul>
          </div>

          {/* Trang đơn */}
          <div className="bg-white p-4 rounded border-l-4 border-orange-500 shadow-sm">
            <strong className="text-orange-700 flex items-center gap-2 text-lg mb-2">
              <Layout className="w-5 h-5" /> 2. Trang đơn (Page)
            </strong>
            <p className="text-sm text-gray-600 mb-2">
              Là các thông tin cố định, ít khi thay đổi.
            </p>
            <ul className="text-xs text-gray-500 list-disc pl-4 space-y-1">
              <li>
                Dùng để viết: Giới thiệu cửa hàng, Chính sách bảo mật, Hướng dẫn
                thanh toán, Liên hệ.
              </li>
              <li>Thường hiển thị ở Menu chính hoặc Chân trang (Footer).</li>
              <li>Chỉ cần viết 1 lần.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Phần B: Cách viết bài chuẩn */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3 flex items-center gap-2">
          B. Hướng dẫn soạn thảo bài viết{" "}
          <PenTool className="w-5 h-5 text-indigo-500" />
        </h3>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Tiêu đề & Tóm tắt</h4>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Tiêu đề:</strong> Phải hấp dẫn. (VD thay vì viết "Thông
                báo nghỉ lễ", hãy viết "Lịch nghỉ lễ 30/4 và Quà tặng đặc biệt
                cho khách hàng").
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Mô tả ngắn (Excerpt):</strong> 2-3 dòng tóm tắt nội
                dung. Đoạn này sẽ hiện bên dưới tiêu đề khi khách lướt danh sách
                bài viết.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Nội dung chính</h4>
              <p className="text-sm text-gray-600 mt-1">
                Khung soạn thảo hoạt động{" "}
                <strong>giống hệt Microsoft Word</strong>.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-gray-700">
                <li>
                  Bôi đen để <strong>In đậm (B)</strong> các ý chính.
                </li>
                <li>
                  Sử dụng nút <strong>Hình ảnh</strong> để chèn ảnh minh họa vào
                  giữa bài. Bài viết có ảnh sẽ giữ chân người đọc lâu hơn.
                </li>
                <li>
                  Nên chia bài viết thành các đoạn nhỏ, có tiêu đề phụ để dễ
                  đọc.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-bold text-gray-900">
                Ảnh đại diện (Thumbnail)
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                Đây là "bộ mặt" của bài viết. Hãy chọn một tấm ảnh đẹp, rõ nét,
                kích thước chữ nhật ngang (tỉ lệ 16:9) để hiển thị đẹp nhất.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Phần C: Mẹo SEO (Lên top Google) */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 p-5 rounded-lg border border-teal-100">
        <h3 className="text-lg font-bold text-teal-800 mb-3 flex items-center gap-2">
          <Search className="w-5 h-5" />
          C. Mẹo nhỏ để lên Top Google (SEO cơ bản)
        </h3>
        <p className="text-sm text-teal-900 mb-3">
          SEO (Search Engine Optimization) hiểu đơn giản là làm cho Google
          "thích" bài viết của bạn. Không cần kỹ thuật cao siêu, bạn chỉ cần
          nhớ:
        </p>
        <ul className="space-y-2 text-sm text-gray-700 bg-white p-4 rounded border border-teal-100">
          <li className="flex gap-2">
            <span className="text-teal-600 font-bold">✅</span>
            <span>
              <strong>Từ khóa:</strong> Nếu bạn muốn khách tìm thấy "giày da
              nam", hãy nhắc đến cụm từ "giày da nam" ở Tiêu đề, ở đoạn đầu tiên
              và rải rác trong bài viết.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-teal-600 font-bold">✅</span>
            <span>
              <strong>Đừng copy 100%:</strong> Google rất ghét nội dung sao
              chép. Hãy tham khảo bài của người khác nhưng viết lại theo văn
              phong của bạn.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-teal-600 font-bold">✅</span>
            <span>
              <strong>Chèn link sản phẩm:</strong> Trong bài viết, hãy khéo léo
              chèn link dẫn đến sản phẩm bạn đang bán. (VD: "Xem ngay mẫu giày
              này <u>tại đây</u>").
            </span>
          </li>
        </ul>
      </div>

      {/* Phần D: Xuất bản */}
      <div className="flex items-start gap-3 bg-gray-50 p-4 rounded border border-gray-200">
        <Globe className="w-6 h-6 text-blue-600 mt-1" />
        <div>
          <h4 className="font-bold text-gray-900">Đăng bài</h4>
          <p className="text-sm text-gray-600">
            Khi viết xong, đừng quên đổi trạng thái từ{" "}
            <strong>Bản nháp (Draft)</strong> sang{" "}
            <strong>Công khai (Published)</strong>. Sau khi lưu, bài viết sẽ
            xuất hiện ngay lập tức trên website.
          </p>
        </div>
      </div>
    </div>
  );
}

// 6. Component Hướng dẫn Khách hàng
export function GuideCustomer() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Khách hàng không chỉ mua sản phẩm, họ mua cả dịch vụ. Phần này giúp bạn
        lắng nghe họ nói gì và giữ chân họ quay lại lần sau.
      </p>

      {/* Phần A: Quản lý Đánh giá (Review) */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-yellow-400 pl-3 flex items-center gap-2">
          A. Quản lý Đánh giá sao & Nhận xét{" "}
          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        </h3>
        <p className="text-gray-700">
          Hệ thống cho phép khách hàng đánh giá 1-5 sao sau khi mua. Tuy nhiên,
          để tránh đối thủ chơi xấu hoặc lời lẽ thô tục, bạn có quyền kiểm
          duyệt.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Kịch bản 1: Đánh giá tốt */}
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <strong className="text-green-800 flex items-center gap-2 mb-2">
              <Heart className="w-4 h-4 text-red-500" /> Đánh giá tốt (4-5 sao)
            </strong>
            <p className="text-sm text-gray-600 mb-3">
              Khi thấy khách khen, hãy bấm nút <strong>Duyệt (Approve)</strong>{" "}
              ngay để hiện lên web.
            </p>
            <div className="bg-white p-3 rounded text-xs text-gray-500 italic border border-green-100">
              <strong>Mẹo:</strong> Nên trả lời lại:{" "}
              <em>"Cảm ơn bạn đã ủng hộ shop ạ!"</em>. Khách sẽ thấy được trân
              trọng.
            </div>
          </div>

          {/* Kịch bản 2: Đánh giá xấu */}
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <strong className="text-red-800 flex items-center gap-2 mb-2">
              <Frown className="w-4 h-4" /> Đánh giá xấu (1-2 sao)
            </strong>
            <p className="text-sm text-gray-600 mb-3">
              Đừng vội xóa! Hãy xem nội dung:
            </p>
            <ul className="text-xs text-gray-700 list-disc pl-4 space-y-1">
              <li>
                <strong>Nếu là Spam/Tục tĩu:</strong> Bấm{" "}
                <strong>Ẩn (Hide)</strong> hoặc <strong>Xóa</strong>.
              </li>
              <li>
                <strong>Nếu khách chê thật:</strong> Hãy giữ lại và trả lời xin
                lỗi công khai. Khách hàng khác sẽ thấy bạn uy tín vì dám nhận
                trách nhiệm.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Phần B: Quản lý Bình luận (Hỏi đáp) */}
      <div className="bg-blue-50 p-5 rounded-lg border border-blue-100">
        <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
          B. Trả lời câu hỏi (Q&A) <MessageCircle className="w-5 h-5" />
        </h3>
        <p className="text-sm text-gray-700 mb-3">
          Khách thường hỏi:{" "}
          <em>"Còn hàng không shop?", "1m70 nặng 60kg mặc size gì?"</em>.
        </p>
        <div className="flex gap-3 items-start bg-white p-4 rounded border border-blue-200">
          <span className="text-2xl">🚀</span>
          <div>
            <strong className="text-gray-900 text-sm">
              Tốc độ là tiền bạc
            </strong>
            <p className="text-sm text-gray-600 mt-1">
              Hãy cố gắng trả lời bình luận trong vòng <strong>15 phút</strong>.
              Lúc đó khách vẫn đang online và hứng thú mua hàng cao nhất. Nếu để
              qua ngày hôm sau, họ đã mua của người khác rồi.
            </p>
          </div>
        </div>
      </div>

      {/* Phần C: Hồ sơ khách hàng */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-500 pl-3 flex items-center gap-2">
          C. Hồ sơ Khách hàng <Users className="w-5 h-5 text-indigo-500" />
        </h3>
        <p className="text-gray-700">
          Vào menu <strong>Khách hàng</strong>, bạn sẽ thấy danh sách tất cả
          những người đã từng mua hàng hoặc đăng ký tài khoản.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border p-4 rounded-lg bg-white shadow-sm">
            <div className="flex items-center gap-2 font-bold text-indigo-700 mb-2">
              <UserCheck className="w-5 h-5" /> Khách hàng thân thiết (VIP)
            </div>
            <p className="text-sm text-gray-600">
              Dựa vào <strong>"Tổng chi tiêu"</strong>, bạn sẽ biết ai là khách
              VIP. Hãy gửi tặng họ mã giảm giá riêng vào ngày sinh nhật hoặc dịp
              lễ để họ tiếp tục ủng hộ.
            </p>
          </div>

          <div className="border p-4 rounded-lg bg-white shadow-sm">
            <div className="flex items-center gap-2 font-bold text-red-600 mb-2">
              <ShieldAlert className="w-5 h-5" /> Cảnh báo "Boom hàng"
            </div>
            <p className="text-sm text-gray-600">
              Nếu thấy một khách hàng đặt nhiều đơn nhưng lịch sử toàn là{" "}
              <strong>"Đã hủy"</strong> hoặc <strong>"Trả hàng"</strong>, hãy
              cẩn thận. Với khách này, bạn nên gọi điện yêu cầu chuyển khoản
              trước thay vì ship COD.
            </p>
          </div>
        </div>
      </div>

      {/* Phần D: Lời khuyên */}
      <div className="bg-gray-100 p-4 rounded-lg text-center text-sm text-gray-600 italic">
        "Một lời chê của khách hàng lan truyền nhanh gấp 10 lần một lời khen.
        Hãy luôn giữ thái độ bình tĩnh và chuyên nghiệp."
      </div>
    </div>
  );
}

// 7. Component Lưu ý Quan trọng (GuideNote) - MỚI
export function GuideNote() {
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-800">
        Để hệ thống vận hành trơn tru và bảo toàn dữ liệu, bạn cần hiểu rõ mối
        quan hệ giữa <strong>Tài khoản người dùng</strong> và các{" "}
        <strong>Tài nguyên</strong> họ tạo ra.
      </p>

      {/* Phần A: Cảnh báo Xóa */}
      <div className="bg-red-50 p-6 rounded-xl border border-red-200">
        <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
          <ShieldAlert className="w-6 h-6" />
          A. CẢNH BÁO KHI XÓA TÀI KHOẢN
        </h3>

        <div className="bg-white p-4 rounded-lg border border-red-100 mb-4 shadow-sm">
          <p className="text-gray-800 font-medium mb-2">
            Hệ thống áp dụng cơ chế{" "}
            <span className="text-red-600 font-bold uppercase">
              "Xóa Sạch" (Hard Delete)
            </span>
            .
          </p>
          <p className="text-sm text-gray-600 mb-3">
            Điều này có nghĩa là khi bạn bấm xóa 1 User (Ví dụ: Nhân viên A), hệ
            thống sẽ không chỉ xóa tên đăng nhập của A, mà còn{" "}
            <strong>truy lùng và xóa vĩnh viễn</strong> tất cả những gì A đã tạo
            ra:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-red-700 font-medium">
            <li>
              🗑️ <strong>Media Files:</strong> Xóa toàn bộ ảnh/video A đã up
              (File trên ổ cứng sẽ biến mất).
            </li>
            <li>
              🗑️ <strong>Orders:</strong> Xóa các đơn hàng A đã đặt (Sẽ làm sai
              lệch báo cáo doanh thu).
            </li>
            <li>
              🗑️ <strong>Posts:</strong> Xóa các bài viết blog A là tác giả.
            </li>
            <li>
              🗑️ <strong>Reviews/Comments/AuditLogs:</strong> Xóa sạch lịch sử
              hoạt động.
            </li>
          </ul>
        </div>

        <div className="flex items-start gap-3 text-red-800 text-sm italic">
          <Trash2 className="w-5 h-5 shrink-0" />
          <span>
            <strong>Lời khuyên:</strong> Chỉ xóa tài khoản rác/spam. Với nhân
            viên nghỉ việc, hãy đổi mật khẩu hoặc chuyển quyền họ thành User
            thường thay vì xóa, để giữ lại lịch sử đơn hàng/bài viết cho công
            ty.
          </span>
        </div>
      </div>

      {/* Phần B: Cơ chế Độc lập khi Tạo/Quản lý */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-500 pl-3 flex items-center gap-2">
          B. Sự độc lập của Tài nguyên{" "}
          <Database className="w-5 h-5 text-blue-500" />
        </h3>
        <p className="text-gray-700">
          Khi tài khoản đang hoạt động (chưa bị xóa), các bảng dữ liệu sau đây
          được quản lý ở các khu vực riêng biệt:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 transition-colors">
            <strong className="text-indigo-700 block mb-1">
              1. Media Files (Thư viện ảnh)
            </strong>
            <p className="text-sm text-gray-600">
              Dù User A up ảnh, nhưng ảnh đó thuộc về "Thư viện chung". Admin
              khác vẫn có thể dùng ảnh đó để đăng bài. Việc sửa thông tin User A
              (đổi tên/pass) không làm hỏng đường dẫn ảnh.
            </p>
          </div>

          <div className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 transition-colors">
            <strong className="text-indigo-700 block mb-1">
              2. Orders (Đơn hàng)
            </strong>
            <p className="text-sm text-gray-600">
              Đơn hàng là một chứng từ kế toán. Nó lưu cứng tên/địa chỉ khách
              lúc mua. Dù sau này User A có đổi tên thành B, thì trên đơn hàng
              cũ vẫn lưu là A (để đối soát).
            </p>
          </div>

          <div className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 transition-colors">
            <strong className="text-indigo-700 block mb-1">
              3. Posts (Bài viết)
            </strong>
            <p className="text-sm text-gray-600">
              Bài viết tồn tại độc lập. Nếu User A bị hạ quyền từ Admin xuống
              Member, bài viết của họ vẫn hiển thị trên web bình thường (chỉ là
              họ không sửa được nữa).
            </p>
          </div>

          <div className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 transition-colors">
            <strong className="text-indigo-700 block mb-1">
              4. Audit Logs (Lịch sử)
            </strong>
            <p className="text-sm text-gray-600">
              Hệ thống ghi lại "Ai làm gì". Dữ liệu này chỉ sinh ra chứ không
              sửa được. Nó độc lập hoàn toàn với thông tin profile hiện tại của
              user.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-3 text-sm text-blue-800 mt-4">
          <Info className="w-5 h-5 shrink-0" />
          <p>
            <strong>Tóm lại:</strong> Khi tạo/sửa user, bạn không cần lo ảnh
            hưởng đến dữ liệu khác. Nhưng khi <strong>XÓA</strong> user, dây
            liên kết (`userId`) sẽ kích hoạt cơ chế dọn dẹp toàn bộ các dữ liệu
            trên.
          </p>
        </div>
      </div>
    </div>
  );
}
