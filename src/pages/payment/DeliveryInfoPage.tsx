import { Link } from "react-router-dom";

function DeliveryInfoPage() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-16">
      {/* Left Column: Form */}
      <div className="lg:col-span-2">
        <p className="text-3xl font-black leading-tight tracking-tight">
          Thông tin giao hàng
        </p>
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium">Họ và tên</p>
              <input
                className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-surface-light p-3 text-sm font-normal placeholder:text-gray-400 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-surface-dark"
                placeholder="Nhập họ tên đầy đủ"
                defaultValue=""
              />
            </label>
            <label className="flex flex-col">
              <p className="pb-2 text-sm font-medium">Số điện thoại</p>
              <input
                className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-surface-light p-3 text-sm font-normal placeholder:text-gray-400 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-surface-dark"
                placeholder="Nhập số điện thoại"
                defaultValue=""
              />
            </label>
          </div>
          <label className="flex flex-col">
            <p className="pb-2 text-sm font-medium">Địa chỉ Email</p>
            <input
              className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-surface-light p-3 text-sm font-normal placeholder:text-gray-400 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-surface-dark"
              placeholder="example@email.com"
              type="email"
              defaultValue=""
            />
          </label>
          <label className="flex flex-col">
            <p className="pb-2 text-sm font-medium">Địa chỉ chi tiết</p>
            <input
              className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-border-light bg-surface-light p-3 text-sm font-normal placeholder:text-gray-400 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-surface-dark"
              placeholder="Số nhà, tên đường, Phường/Xã, Quận/Huyện, Tỉnh/Thành phố"
              defaultValue=""
            />
          </label>
          <div>
            <p className="pb-2 text-sm font-medium">Phương thức vận chuyển</p>
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center rounded-lg border border-primary bg-primary/5 p-4 transition-all dark:border-primary dark:bg-primary/20">
                <input
                  defaultChecked
                  className="form-radio h-4 w-4 text-primary focus:ring-primary/50"
                  name="shipping"
                  type="radio"
                />
                <div className="ml-4 flex flex-1 justify-between">
                  <p className="text-sm font-medium">Giao hàng tiêu chuẩn</p>
                  <p className="text-sm font-semibold">30.000₫</p>
                </div>
              </label>
              <label className="flex cursor-pointer items-center rounded-lg border border-border-light bg-surface-light p-4 transition-all hover:border-gray-400 dark:border-border-dark dark:bg-surface-dark dark:hover:border-gray-500">
                <input
                  className="form-radio h-4 w-4 text-primary focus:ring-primary/50"
                  name="shipping"
                  type="radio"
                />
                <div className="ml-4 flex flex-1 justify-between">
                  <p className="text-sm font-medium">Giao hàng nhanh</p>
                  <p className="text-sm font-semibold">50.000₫</p>
                </div>
              </label>
            </div>
          </div>
          <div className="flex items-center justify-end border-t border-border-light pt-6 dark:border-border-dark">
            <Link to={"pay"}>
              <button className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-8 text-base font-bold text-white transition-all hover:bg-primary/90">
                Tiếp tục đến thanh toán
              </button>
            </Link>
          </div>
        </div>
      </div>
      {/* Right Column: Order Summary */}
      <div className="lg:col-span-1">
        <div className="sticky top-28 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
          <h3 className="text-xl font-bold">Tóm tắt đơn hàng</h3>
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-4">
              <img
                className="h-16 w-16 rounded-lg object-cover"
                data-alt="Red running shoe"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvbIIKTNo-TImO1vHTi-FZIZ-16eOnFMSRZ8MqfmmBvFvoygkc0_HnSumVeiM9Xqu7xMEdU6D8ji3p1GCmh7MhmZYDcc6CrLy3ZkwXS9ejdDEudXLjbA0bTrqs_vv-0RmoohLRo8BdB9FxYZ8cNqQ4GvM92sw9ZyuEuxbqa8C4I16hjD8MT_o6PWLAWX642sUUiDD498JdhwBjW67yWS6zI4XiBL2dWeU38fCIhj1im8NAGGqHacEQSPYJCIS0kIQHG6p_spJLRC4"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold">Giày chạy bộ năng động</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Màu: Đỏ, Size: 42
                </p>
              </div>
              <p className="text-sm font-medium">1.250.000₫</p>
            </div>
            <div className="flex items-start gap-4">
              <img
                className="h-16 w-16 rounded-lg object-cover"
                data-alt="Black headphones"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKbBIAahFDVpQTwzRxWplKmWx_wLZbIbttYObpuQaLVG39LcgrVhvG5G5QpmxNhbOzUZBsNIoRoYNLukQCqOE9YLtzeBnM_zsLhk0S-1qKyYhC0E056lmEU8IwzMrtPZ1hFguf8Iez2IQ3gDlfypRy2-43MOqW17m2M9uzn83y2vutS-X3RQ43NvRMHdPcPrBeSfO5t10wyk7NInUguuGyoMRfB7FtyPXsmdIq4bvKoQRajoiSHHOdWxKKD7bRT90j5dk5UqRFsGk"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold">Tai nghe chống ồn</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Màu: Đen
                </p>
              </div>
              <p className="text-sm font-medium">2.800.000₫</p>
            </div>
          </div>
          <div className="mt-6 space-y-3 border-t border-border-light pt-6 dark:border-border-dark">
            <div className="flex justify-between text-sm">
              <p className="text-gray-600 dark:text-gray-300">Tạm tính</p>
              <p className="font-medium">4.050.000₫</p>
            </div>
            <div className="flex justify-between text-sm">
              <p className="text-gray-600 dark:text-gray-300">Phí vận chuyển</p>
              <p className="font-medium">30.000₫</p>
            </div>
            <div className="flex justify-between text-sm">
              <p className="text-gray-600 dark:text-gray-300">Thuế (VAT)</p>
              <p className="font-medium">405.000₫</p>
            </div>
          </div>
          <div className="mt-6 flex justify-between border-t border-border-light pt-6 dark:border-border-dark">
            <p className="text-base font-bold">Tổng cộng</p>
            <p className="text-xl font-bold text-primary">4.485.000₫</p>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
            <span className="material-symbols-outlined text-base">lock</span>
            <span>Thanh toán an toàn với mã hóa SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryInfoPage;
