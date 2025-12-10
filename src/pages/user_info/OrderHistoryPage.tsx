import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoMdSearch } from "react-icons/io";

function OrderHistoryPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <div className="flex min-w-72 flex-col gap-2">
          <h1 className="text-text-light-primary dark:text-text-dark-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
            Lịch sử mua hàng
          </h1>
          <p className="text-text-light-secondary dark:text-text-dark-secondary text-base font-normal leading-normal">
            Xem lại các đơn hàng đã đặt trước đây của bạn.
          </p>
        </div>
      </div>
      <div className="relative mb-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <IoMdSearch className="!text-2xl text-text-light-secondary dark:text-text-dark-secondary" />
        </div>
        <input
          className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-text-light-primary dark:text-text-dark-primary placeholder:text-text-light-secondary placeholder:dark:text-text-dark-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
          placeholder="Tìm kiếm theo mã đơn hàng, tên sản phẩm, ngày mua..."
          type="search"
        />
      </div>
      <div className="bg-card-light dark:bg-card-dark rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-background-light dark:bg-background-dark">
              <tr>
                <th className="p-4 text-sm font-bold text-text-light-primary dark:text-text-dark-primary">
                  Mã đơn hàng
                </th>
                <th className="p-4 text-sm font-bold text-text-light-primary dark:text-text-dark-primary">
                  Ngày mua
                </th>
                <th className="p-4 text-sm font-bold text-text-light-primary dark:text-text-dark-primary">
                  Tổng tiền
                </th>
                <th className="p-4 text-sm font-bold text-text-light-primary dark:text-text-dark-primary">
                  Trạng thái
                </th>
                <th className="p-4 text-sm font-bold text-text-light-primary dark:text-text-dark-primary" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              <tr className="hover:bg-black/5 dark:hover:bg-white/5">
                <td className="p-4 text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                  #12345
                </td>
                <td className="p-4 text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  20/07/2023
                </td>
                <td className="p-4 text-sm text-text-light-primary dark:text-text-dark-primary font-medium">
                  1.500.000₫
                </td>
                <td className="p-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    Đã giao hàng
                  </span>
                </td>
                <td className="p-4 text-right">
                  <a
                    className="text-primary hover:underline text-sm font-medium"
                    href="#"
                  >
                    Xem chi tiết
                  </a>
                </td>
              </tr>
              <tr className="hover:bg-black/5 dark:hover:bg-white/5">
                <td className="p-4 text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                  #12344
                </td>
                <td className="p-4 text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  15/07/2023
                </td>
                <td className="p-4 text-sm text-text-light-primary dark:text-text-dark-primary font-medium">
                  850.000₫
                </td>
                <td className="p-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    Đã giao hàng
                  </span>
                </td>
                <td className="p-4 text-right">
                  <a
                    className="text-primary hover:underline text-sm font-medium"
                    href="#"
                  >
                    Xem chi tiết
                  </a>
                </td>
              </tr>
              <tr className="hover:bg-black/5 dark:hover:bg-white/5">
                <td className="p-4 text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                  #12300
                </td>
                <td className="p-4 text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  01/06/2023
                </td>
                <td className="p-4 text-sm text-text-light-primary dark:text-text-dark-primary font-medium">
                  2.100.000₫
                </td>
                <td className="p-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                    Đã hủy
                  </span>
                </td>
                <td className="p-4 text-right">
                  <a
                    className="text-primary hover:underline text-sm font-medium"
                    href="#"
                  >
                    Xem chi tiết
                  </a>
                </td>
              </tr>
              <tr className="hover:bg-black/5 dark:hover:bg-white/5">
                <td className="p-4 text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
                  #12155
                </td>
                <td className="p-4 text-sm text-text-light-secondary dark:text-text-dark-secondary">
                  25/05/2023
                </td>
                <td className="p-4 text-sm text-text-light-primary dark:text-text-dark-primary font-medium">
                  550.000₫
                </td>
                <td className="p-4 text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    Đã giao hàng
                  </span>
                </td>
                <td className="p-4 text-right">
                  <a
                    className="text-primary hover:underline text-sm font-medium"
                    href="#"
                  >
                    Xem chi tiết
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-border-light dark:border-border-dark">
          <button
            className="flex items-center gap-2 px-4 h-9 rounded-lg text-sm font-medium text-text-light-secondary dark:text-text-dark-secondary hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled
          >
            <FaChevronLeft className="!text-xl" />
            <span>Trước</span>
          </button>
          <div className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            Trang 1 / 5
          </div>
          <button className="flex items-center gap-2 px-4 h-9 rounded-lg text-sm font-medium text-text-light-secondary dark:text-text-dark-secondary hover:bg-black/5 dark:hover:bg-white/5">
            <span>Tiếp</span>
            <FaChevronRight className="!text-xl" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderHistoryPage;
