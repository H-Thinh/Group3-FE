import { FaStar } from "react-icons/fa";

function OrderPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <div className="flex min-w-72 flex-col gap-2">
          <h1 className="text-text-light-primary dark:text-text-dark-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
            Quản lý đơn hàng
          </h1>
          <p className="text-text-light-secondary dark:text-text-dark-secondary text-base font-normal leading-normal">
            Xem và quản lý các đơn hàng hiện tại và đang chờ xử lý.
          </p>
        </div>
      </div>
      <div className="bg-card-light dark:bg-card-dark rounded-xl shadow-sm p-4 sm:p-6 flex flex-col gap-6">
        <div className="flex flex-col gap-4 border border-border-light dark:border-border-dark rounded-lg p-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-4 border-b border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Mã đơn hàng: #DH-123456
              </p>
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ngày đặt: 25/10/2023
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 w-fit">
              Đang xử lý
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <img
                alt="Product Image 1"
                className="w-20 h-20 object-cover rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3z8bp9X3qHfGntexLsSlQlq_daXygFbGfnCiNSAYT1_3E4UeVwk0Cs0qEpGucpkyI8cwJLhst41Z5cY55omVWXe7-val1Tyf6pvWkI5Vvu0VR9QnZ-KSGiWWzYd3dKs4MFdK9kLocPvCGaB4OWErR_SW0BcD4hp64wdyodkDLSNyaXa8dLpsR3lfFeeCzHFvu_-F_5ICZwVvadNtIcdAO11IFzCrBy3S5tavX5PAz0nZ3N5Lz5bL0AqP1Td708YeCy6IcVeJ3u_Q"
              />
              <div className="flex flex-col flex-grow">
                <h4 className="font-semibold text-text-light-primary dark:text-text-dark-primary">
                  Giày chạy bộ thể thao
                </h4>
                <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  Số lượng: 1
                </p>
                <p className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary mt-auto">
                  1.250.000₫
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4 border-t border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ước tính giao hàng: 28/10/2023
              </p>
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Tổng cộng: 1.250.000₫
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 text-text-light-primary dark:text-text-dark-primary bg-transparent border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5 text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Liên hệ hỗ trợ</span>
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-text-light-primary dark:bg-primary/30 dark:text-text-dark-primary text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Xem chi tiết</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border border-border-light dark:border-border-dark rounded-lg p-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-4 border-b border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Mã đơn hàng: #DH-123455
              </p>
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ngày đặt: 22/10/2023
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 w-fit">
              Đang vận chuyển
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <img
                alt="Product Image 2"
                className="w-20 h-20 object-cover rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOPZIb0-hHrT461-QgwlmZlehQBJVe9J84XnbP5uyVlH12ANlc0ZZ4AzzwzYXXapNiZB6uvC7rbAy6fqfP8O_aEcuMM6xilzqRHLItNebzwqiavj5QpobG1ujWcKFUQADQC2spgMh1hZzSQk1QOlaSNqpaA7qix_MwPjDMeoby6FNC6SbAYB34X40JR4sS80Ow5E685yiUhix2ZyBJ5VMPR_FFNDBWy2WgSEYEl8-HSIihSIjIWCTKjmLEOJCgpV0tJ7Zd7JZU3h0"
              />
              <div className="flex flex-col flex-grow">
                <h4 className="font-semibold text-text-light-primary dark:text-text-dark-primary">
                  Tai nghe không dây
                </h4>
                <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  Số lượng: 2
                </p>
                <p className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary mt-auto">
                  1.400.000₫
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4 border-t border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ước tính giao hàng: 25/10/2023
              </p>
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Tổng cộng: 2.800.000₫
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 text-text-light-primary dark:text-text-dark-primary bg-transparent border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5 text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Liên hệ hỗ trợ</span>
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-text-light-primary text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Xem chi tiết</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border border-border-light dark:border-border-dark rounded-lg p-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-4 border-b border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Mã đơn hàng: #DH-123454
              </p>
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ngày đặt: 18/10/2023
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 w-fit">
              Đã giao hàng
            </span>
          </div>
          <div className="flex flex-col divide-y divide-border-light dark:divide-border-dark">
            <div className="flex flex-col gap-4 py-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  alt="Product Image 3"
                  className="w-20 h-20 object-cover rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmWDGOE9xCNKfH2f54le1kRdrQEbC9hWVFttCUDnE4_J4lXrMx5RCO8MAs0HYqkwMCyPOHEp69m4opFgBOJRC7Z9EFu8RRA8xRr3ClTeBH3LnHZ17Mzf1FzbhEfWh6Ajeo1FxxCPJ_kq4h-MbLbOlX3BZ4OnsFIWnkH6U_y2ue3hMpJIBmk7l_LKGe6rImO48TuaklL9x-Zgm1N4JkWRWLNI5X9coYJfR_Q8ePTtazspiNe-To-2veFVUuK7FuSLN4dwaTsgrw_tE"
                />
                <div className="flex flex-col flex-grow gap-2">
                  <h4 className="font-semibold text-text-light-primary dark:text-text-dark-primary">
                    Đồng hồ thông minh
                  </h4>
                  <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                    Số lượng: 1
                  </p>
                  <p className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                    4.500.000₫
                  </p>
                </div>
                <button className="flex min-w-[84px] self-start sm:self-center cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-text-light-primary dark:bg-primary/30 dark:text-text-dark-primary text-xs font-bold leading-normal tracking-[0.015em]">
                  <span className="truncate">Đánh giá sản phẩm</span>
                </button>
              </div>
              <div className="mt-4 flex flex-col gap-4 p-4 bg-background-light dark:bg-background-dark rounded-lg border border-border-light dark:border-border-dark">
                <p className="font-medium text-text-light-primary dark:text-text-dark-primary">
                  Đánh giá của bạn
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                    Chất lượng sản phẩm:
                  </p>
                  <div className="flex text-yellow-400">
                    <FaStar
                      className="!text-xl cursor-pointer mr-1"
                      size={16}
                    />
                    <FaStar
                      className="!text-xl cursor-pointer mr-1"
                      size={16}
                    />
                    <FaStar
                      className="!text-xl cursor-pointer mr-1"
                      size={16}
                    />
                    <FaStar
                      className="!text-xl cursor-pointer mr-1"
                      size={16}
                    />
                    <FaStar
                      className="!text-xl cursor-pointer mr-1"
                      size={16}
                    />
                  </div>
                </div>
                <textarea
                  className="w-full bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg p-2 text-sm text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary/70 dark:placeholder:text-text-dark-secondary/70 focus:ring-primary focus:border-primary"
                  placeholder="Hãy chia sẻ cảm nhận của bạn về sản phẩm..."
                  rows={3}
                  defaultValue={""}
                />
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                    Thêm hình ảnh thực tế (tối đa 5 ảnh):
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    <div className="relative group aspect-square">
                      <img
                        alt="Uploaded product image 1"
                        className="w-full h-full object-cover rounded-lg"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmWDGOE9xCNKfH2f54le1kRdrQEbC9hWVFttCUDnE4_J4lXrMx5RCO8MAs0HYqkwMCyPOHEp69m4opFgBOJRC7Z9EFu8RRA8xRr3ClTeBH3LnHZ17Mzf1FzbhEfWh6Ajeo1FxxCPJ_kq4h-MbLbOlX3BZ4OnsFIWnkH6U_y2ue3hMpJIBmk7l_LKGe6rImO48TuaklL9x-Zgm1N4JkWRWLNI5X9coYJfR_Q8ePTtazspiNe-To-2veFVUuK7FuSLN4dwaTsgrw_tE"
                      />
                      <button className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="material-symbols-outlined !text-base">
                          close
                        </span>
                      </button>
                    </div>
                    <div className="relative group aspect-square">
                      <img
                        alt="Uploaded product image 2"
                        className="w-full h-full object-cover rounded-lg"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQJqiLAMioUyaQWF2vwcTfdTv_HZRaXS6SwpGdnd1KtU2o1wz7vnsQo98M0oivXtRztjJMzg-sSMa5OT22UE3WauDVn_rwkh_Do5XeFSyn5LjHhkeGvlDoiGc-t6j847grqTg6q5HXGWwmZZGZuu8JHNx6-x9oVDE1kkx8Pl9nJkctKU-YDjE3T2w3T6MIjpiX7rX8Bb4mUHJQ3cj4OOLY0eAYhNnwiHGz-r8TGpAOLB0kJCaZJqKLNA2YZztTl6iWGhSeAoIv3Fs"
                      />
                      <button className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="material-symbols-outlined !text-base">
                          close
                        </span>
                      </button>
                    </div>
                    <label className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed border-border-light dark:border-border-dark rounded-lg cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 aspect-square">
                      <div className="flex flex-col items-center justify-center text-center p-2">
                        <span className="material-symbols-outlined text-text-light-secondary dark:text-text-dark-secondary">
                          add_a_photo
                        </span>
                        <p className="text-xs text-text-light-secondary dark:text-text-dark-secondary mt-1">
                          Tải ảnh lên
                        </p>
                      </div>
                      <input className="hidden" multiple type="file" />
                    </label>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 text-text-light-primary dark:text-text-dark-primary bg-transparent border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5 text-xs font-bold leading-normal tracking-[0.015em]">
                    <span className="truncate">Hủy</span>
                  </button>
                  <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-text-light-primary text-xs font-bold leading-normal tracking-[0.015em]">
                    <span className="truncate">Gửi đánh giá</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4 border-t border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Đã giao ngày: 21/10/2023
              </p>
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Tổng cộng: 4.500.000₫
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 text-text-light-primary dark:text-text-dark-primary bg-transparent border border-border-light dark:border-border-dark hover:bg-black/5 dark:hover:bg-white/5 text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Xem chi tiết</span>
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-text-light-primary dark:bg-primary/30 dark:text-text-dark-primary text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Mua lại</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border border-border-light dark:border-border-dark rounded-lg p-4 opacity-60">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-4 border-b border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Mã đơn hàng: #DH-123450
              </p>
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Ngày đặt: 15/10/2023
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:red-300 w-fit">
              Đã hủy
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <img
                alt="Product Image Placeholder"
                className="w-20 h-20 object-cover rounded-lg"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOPZIb0-hHrT461-QgwlmZlehQBJVe9J84XnbP5uyVlH12ANlc0ZZ4AzzwzYXXapNiZB6uvC7rbAy6fqfP8O_aEcuMM6xilzqRHLItNebzwqiavj5QpobG1ujWcKFUQADQC2spgMh1hZzSQk1QOlaSNqpaA7qix_MwPjDMeoby6FNC6SbAYB34X40JR4sS80Ow5E685yiUhix2ZyBJ5VMPR_FFNDBWy2WgSEYEl8-HSIihSIjIWCTKjmLEOJCgpV0tJ7Zd7JZU3h0"
              />
              <div className="flex flex-col flex-grow">
                <h4 className="font-semibold text-text-light-primary dark:text-text-dark-primary">
                  Tai nghe không dây
                </h4>
                <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  Số lượng: 1
                </p>
                <p className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary mt-auto">
                  1.400.000₫
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4 border-t border-border-light dark:border-border-dark">
            <div className="flex flex-col">
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
                Đã hủy ngày: 16/10/2023
              </p>
              <p className="font-bold text-text-light-primary dark:text-text-dark-primary">
                Tổng cộng: 1.400.000₫
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary/20 text-text-light-primary dark:bg-primary/30 dark:text-text-dark-primary text-xs font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Mua lại</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderPage;
