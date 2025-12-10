import { IoPersonOutline, IoSettingsOutline } from "react-icons/io5";
import { MdLocalShipping } from "react-icons/md";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { Link } from "react-router-dom";

function SideBarLeftForUser() {
  return (
    <div className="sticky top-8 flex h-full min-h-[700px] flex-col justify-between rounded-xl bg-card-light dark:bg-card-dark p-4 shadow-sm">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12"
            data-alt="User avatar with abstract gradient"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAayEHQ7c47ofOaIltjUMd0w817_dxwvr0LQBNhP4kkrOcvNQFmx7hikC1Lt-bfqvyVx8dKOLLcZ5L-T31kvYq47ydHrGq2emZBn9XrJAiCPlil5ptS0xpACS262uCgnHQn3ijouQFfdNOhCPXtlWS7m34gMIhrRuB5qUMJiOLjb8C0o_UmgCfe3e-zMbMKB3H8pWu-7fapAUBWXiowvob1rgF49a_lYJGTHaDssYY6Z6PDiiz6VAqMLgvV7tXccSYNApFY2x0dWMI")',
            }}
          />
          <div className="flex flex-col">
            <h1 className="text-text-light-primary dark:text-text-dark-primary text-base font-bold leading-normal">
              Tên người dùng
            </h1>
            <p className="text-text-light-secondary dark:text-text-dark-secondary text-sm font-normal leading-normal">
              user.email@example.com
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-4">
          <Link
            to={"/info"}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          >
            <IoPersonOutline className="!text-2xl text-text-light-primary dark:text-text-dark-primary" />
            <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
              Thông tin cá nhân
            </p>
          </Link>
          <Link
            to={"/info/orderhistory"}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          >
            <IoPersonOutline className="!text-2xl text-text-light-primary dark:text-text-dark-primary" />
            <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
              Lịch sử mua hàng
            </p>
          </Link>
          <Link
            to={"/info/order"}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/20 text-text-light-primary dark:text-text-dark-primary"
          >
            <MdLocalShipping className="!text-2xl" />
            <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
              Quản lý đơn hàng
            </p>
          </Link>
          <Link
            to={"/info/point"}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          >
            <IoPersonOutline className="!text-2xl text-text-light-primary dark:text-text-dark-primary" />
            <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
              Điểm tích lũy
            </p>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <a
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          href="#"
        >
          <IoSettingsOutline className="!text-2xl text-text-light-primary dark:text-text-dark-primary" />
          <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
            Cài đặt
          </p>
        </a>
        <a
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          href="#"
        >
          <IoIosHelpCircleOutline className="!text-2xl text-text-light-primary dark:text-text-dark-primary" />
          <p className="text-text-light-primary dark:text-text-dark-primary text-sm font-medium leading-normal">
            Trợ giúp
          </p>
        </a>
        <button className="flex min-w-[84px] w-full mt-4 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-primary text-text-light-primary text-sm font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}

export default SideBarLeftForUser;
