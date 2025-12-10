import { FaStore } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { MdOutlineSearchOff } from "react-icons/md";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import axios from "axios";
import { setCart } from "../../slices/cartSlice";

function Header() {
  const items = useSelector((state: RootState) => state.cart.items);
  const total = Object.values(items).reduce((a, b) => a + b, 0);
  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get("http://localhost:3002/api/cart/list/1/1")
      .then((res) => {
        const cartItems = res.data.cart;
        dispatch(setCart(cartItems));
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <header className="whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-6 md:px-10 py-3 bg-background-light dark:bg-background-dark top-0 z-50">
      <div className="container flex items-center justify-between ">
        <div className="flex items-center gap-8">
          <Link
            to={"/"}
            className="flex items-center gap-2 text-text-light dark:text-text-dark"
          >
            <FaStore className="text-3xl text-primary" />
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">
              BrandName
            </h2>
          </Link>
        </div>
        <div className="hidden md:flex flex-1 justify-around">
          <div className="relative w-full max-w-lg group">
            <label className="flex flex-col w-full !h-12">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
                <div className="text-text-light/70 dark:text-text-dark/70 flex border-none bg-border-light dark:bg-card-dark items-center justify-center pl-4 rounded-l-xl border border-r-0 border-border-light dark:border-border-dark">
                  <IoSearchOutline />
                </div>
                <input
                  className="focus:outline-none focus:ring-0 form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border bg-border-light dark:bg-card-dark h-full placeholder:text-text-light/70 dark:placeholder:text-text-dark/70 px-4 border-l-0 text-base font-normal leading-normal border-border-light dark:border-border-dark"
                  placeholder="Tìm kiếm sản phẩm..."
                  value="smart"
                />
              </div>
            </label>

            <div className="hidden absolute top-full left-0 right-0 mt-2 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-lg overflow-hidden text-left z-10">
              <ul className="divide-y divide-border-light dark:divide-border-dark">
                <li className="p-4 hover:bg-primary/10 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <img
                      alt="Smartwatch Pro X"
                      className="w-12 h-12 object-cover rounded-lg"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgE4ggDlPW7g6FGH0MCdmaQpPTdPFmrww5e_LK-EKUcPsurSu5BN0ZHFs5wAGOcewyihQqTJURmITmfRcrOXjWktDrZPG-T72M8FDzw0tcMza0UJ3zhjIkQqtPPj7_Em0p_MsfPFuAnd1LQofiGD9u_PPgI7PINM8aWXmvE6PcfYIUpPuuE07-dEE8RH1qkO7jxcmf5TjRjDAvDv5zfimxMAIRQjPZ8mDqGElfu-jrZl9V7ZsBP-jU36EVcaRsFV_ATmtmhFGbNFQ"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-text-light dark:text-text-dark text-base">
                        Smartwatch Pro X
                      </p>
                      <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                        Trong 'Đồng hồ thông minh'
                      </p>
                    </div>
                    <p className="text-sm font-medium text-text-light dark:text-text-dark">
                      7.500.000đ
                    </p>
                  </div>
                </li>
                <li className="p-4 hover:bg-primary/10 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <img
                      alt="Tai nghe không dây"
                      className="w-12 h-12 object-cover rounded-lg"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLAA2uuBVEud24J0NGDmIjKfjl_iggkHvaLG8uxuZVvzD3G-IcN85jaNUPYD_5ip723wllXqy9ei_TclWGZYN7yRsNGVk2czhFCN01ROTaXybMTFq2gYGW3jSfL0LKwhO5lr8NX0UhDJHx1m7TmwufrLgqnSJd1Sn3AaDnNnOeF6Rn-Uhp4xvy8BANzhZo0jg_k_jPiSsT-xZzM23Zl994Te_agKNmaW6D413OvOODcWEFDcrvxSPKsBpi0SyOyCvHYihkdSnGwRU"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-text-light dark:text-text-dark text-base">
                        Tai nghe SmartBass
                      </p>
                      <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                        Trong 'Thiết bị âm thanh'
                      </p>
                    </div>
                    <p className="text-sm font-medium text-text-light dark:text-text-dark">
                      4.150.000đ
                    </p>
                  </div>
                </li>
                <li className="p-4 hover:bg-primary/10 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-background-light dark:bg-background-dark rounded-lg">
                      <span className="material-symbols-outlined text-text-light/50 dark:text-text-dark/50 text-2xl">
                        label
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-text-light dark:text-text-dark text-base">
                        Đồng hồ thông minh
                      </p>
                      <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                        Danh mục
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <div className="p-10 text-center">
                <MdOutlineSearchOff className="material-symbols-outlined text-5xl text-text-light/20 dark:text-text-dark/20 mb-4 m-auto" />
                <p className="text-text-light/70 dark:text-text-dark/70">
                  Không tìm thấy kết quả phù hợp khác.
                </p>
              </div>
            </div>
          </div>

          {/* <div className="flex items-center gap-2">
            <Link
              to={"/category"}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-transparent px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-light/70 dark:text-text-dark/70 hover:bg-primary/20 hover:text-text-light dark:hover:text-text-dark"
            >
              Thể loại
            </Link>
            <Link
              to={"/sale"}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-transparent px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-light/70 dark:text-text-dark/70 hover:bg-primary/20 hover:text-text-light dark:hover:text-text-dark"
            >
              Sale
            </Link>
            <Link
              to={"/category"}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-light dark:text-text-dark"
            >
              Nam
            </Link>
            <Link
              to={"/category"}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-transparent px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-light/70 dark:text-text-dark/70 hover:bg-primary/20 hover:text-text-light dark:hover:text-text-dark"
            >
              Nữ
            </Link>
            <Link
              to={"/category"}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-transparent px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-light/70 dark:text-text-dark/70 hover:bg-primary/20 hover:text-text-light dark:hover:text-text-dark"
            >
              Unisex
            </Link>
          </div> */}
        </div>
        <div className="flex justify-end gap-2">
          {/* <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-transparent text-text-light dark:text-text-dark hover:bg-primary/20 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
            <IoPersonOutline className="text-xl" />
          </button> */}
          <Link to={"/info"}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5mo65JZvjKp6Szj-9f6BMvLAMW89ZuWAlR7dfbBBRLzLgk-3ui66PriRFoPiKVS1Ie7mLTCDItRYvtv72cHYjgEySRDtmZ6iWZshlG5dhl-8b0IrV54im9IxSeR4qbQ6iOFYCRyyaZIYwjO_LX_rIYaamw7Yx3A3-bwSvFaqJ7NGNu_fqbOdS2WSil1TSr2G64iwa8o9_Cz5oU1EmTThK01_-lzYYkx1UwqE44JQRfQGn9zTv9mJLzeyDQt97Et6WwCNx-9yOXhs"
              alt=""
              className="cursor-pointer h-10 w-10 rounded-full bg-cover bg-center bg-no-repeat"
            />
          </Link>
          <Link to="/cart">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center rounded-lg h-10 bg-transparent text-text-light dark:text-text-dark hover:bg-primary/20 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
              <div className="relative">
                <FiShoppingCart className="text-xl" />

                {/* Badge số lượng */}
                <span className="absolute -top-2 -right-3 rounded-full bg-red-500 text-white text-[10px] px-1.5 py-[1px]">
                  {total}
                </span>
              </div>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
