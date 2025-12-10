import { FaLock, FaRegCreditCard } from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";

function OrderConfirmPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Xác nhận đơn hàng
        </h1>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">
            Sản phẩm
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                alt="Giày chạy bộ năng động màu đỏ"
                className="w-16 h-16 object-cover rounded-lg bg-slate-100 dark:bg-slate-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3y7XTcUy5zgFCE_HJXsAxuvWiaT0pUMsjZjeuYvuJHuKj-J6rrE_OaYONnOHVuzfLddKXRudelv5XWWdNZ8WB7N7gR4sibTBtuzjqeUAbNDStCrsHYx0VtUuDXodDqfXWCS4JYZOlZNaSPXYur5VNOXgzPtOo8PfOcTzgZit3CTTs0nGNBPLmRc2XTylXxSxK_FkV-R12dJ6ICsy-dUf7aJHltjVFxrVlz3AVu2VS3JOY4TfdP56_9fr_UkmL4kP0RnBqq0bTZUE"
              />
              <div className="flex-1">
                <p className="font-semibold">Giày chạy bộ năng động</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Màu: Đỏ, Size: 42
                </p>
              </div>
              <p className="font-semibold">1.250.000₫</p>
            </div>
            <div className="flex items-center gap-4">
              <img
                alt="Tai nghe chống ồn màu đen"
                className="w-16 h-16 object-cover rounded-lg bg-slate-100 dark:bg-slate-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBloojwv4RifFzpsEtmaQNDd3pGjwgutJDukFx_hsLZP3-_zBiDIGgO5QcVZSk7Q-IesBszrQLUiNkZ6nlA4-sGegCgQB2Fw8li4UkmNp4CGj9sQB2gwyyDym_Dpu50YIPB_56VVum8FSe0-KoU5p3kGPUYDwsWEU1k-ASPjipPWNrqvjbKqX7tLNYiJ_cHbaPcT02TkRvJ00HYqvj2vpxhFQ_wzFPJWmTKNGYfS2fnImvHT0xanni10_WEIC6g1uKwRE_9YKKBbi4"
              />
              <div className="flex-1">
                <p className="font-semibold">Tai nghe chống ồn</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Màu: Đen
                </p>
              </div>
              <p className="font-semibold">2.800.000₫</p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">
              Địa chỉ giao hàng
            </h2>
            <div className="space-y-2 text-slate-600 dark:text-slate-300">
              <p className="font-semibold">Nguyễn Văn A</p>
              <p>0987 654 321</p>
              <p>123 Đường ABC, Phường 1, Quận 2, Thành phố Hồ Chí Minh</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">
              Phương thức
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MdOutlineLocalShipping className="text-slate-500 dark:text-slate-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  Giao hàng tiêu chuẩn
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaRegCreditCard className="text-slate-500 dark:text-slate-400" />
                <span className="text-slate-600 dark:text-slate-300">
                  Thẻ tín dụng/ghi nợ
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
            Tóm tắt đơn hàng
          </h2>
          <div className="space-y-3 text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Tạm tính</span>
              <span>4.050.000₫</span>
            </div>
            <div className="flex justify-between">
              <span>Phí vận chuyển</span>
              <span>30.000₫</span>
            </div>
            <div className="flex justify-between">
              <span>Thuế (VAT)</span>
              <span>405.000₫</span>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 my-4" />
          <div className="flex justify-between items-center text-slate-900 dark:text-white">
            <span className="font-bold text-lg">Tổng cộng</span>
            <span className="font-bold text-2xl text-primary">4.485.000₫</span>
          </div>
        </div>
        <button className="w-full bg-primary text-white font-bold py-4 px-6 rounded-lg hover:bg-green-600 transition-colors duration-300 flex items-center justify-center gap-2">
          <FaLock />
          <span>Hoàn tất đơn hàng</span>
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmPage;
