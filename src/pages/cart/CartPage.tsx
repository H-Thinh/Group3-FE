import { FiShoppingCart } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";

import { useDispatch, useSelector } from "react-redux";

import { data, Link } from "react-router-dom";

import { useEffect, useState } from "react";

import axios from "axios";
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
} from "../../slices/cartSlice";
import { RootState } from "../../store/store";

function CartPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  const [dataCart, setDataCart] = useState<
    {
      product_id: number;
      name: string;
      image: string;
      price: number;
      quantity: number;
      checked: boolean;
    }[]
  >([]);

  const [cartId, setCartId] = useState<number | null>(null);

  const total = dataCart.reduce(
    (sum, cart) =>
      cart.checked ? sum + cart.price * cart.quantity : sum,
    0
  );

  useEffect(() => {
    if (!user) {
      return;
    }

    // Lấy cart của user
    axios
      .get(`http://localhost:3002/api/cart/user/${user.id}`)
      .then((res) => {
        const cart = res.data.cart;
        setCartId(cart.id);

        // Lấy items trong cart
        return axios.get(`http://localhost:3002/api/cart/show/${cart.id}/${user.id}`);
      })
      .then((res) => {
        const cartItems = res.data.cart;
        setDataCart(
          cartItems.map((item: any) => ({ ...item, checked: false }))
        );
      })
      .catch((error) => {
        console.log(error);
      });
  }, [user]);

  function handleUpdateCart(id: number, quantity: number) {
    if (quantity <= 0) {
      alert("Số lượng phải lớn hơn 0");
      return;
    }

    if (!cartId) return;

    // Update local state
    setDataCart((prev) =>
      prev.map((item) =>
        item.product_id === id ? { ...item, quantity } : item
      )
    );

    // Update backend
    const data = { items: { [id]: quantity } };
    axios
      .put(`http://localhost:3002/api/cart/update/${cartId}`, data)
      .then((res) => {
        console.log(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  const handleDeleteCartItem = (product_id: number) => {
    if (!cartId) return;

    setDataCart((prev) =>
      prev.filter((item) => item.product_id !== product_id)
    );
    dispatch(removeFromCart(product_id));

    axios
      .delete(`http://localhost:3002/api/cart/delete/${cartId}/${product_id}`)
      .then(console.log)
      .catch(console.log);
  };

  // function handleSubmitOrder() {
  //   const orders = dataCart.filter((cart) => cart.checked === true);

  //   const data = {
  //     user_id: 1,
  //     total_amount: total,
  //     order_status: "Thanh toán khi nhận hàng",
  //     items: orders.map((order) => ({
  //       product_id: order.product_id,
  //       quantity: items[order.product_id],
  //       price: order.price,
  //     })),
  //     payment_status: "Tiền mặt",
  //   };

  //   axios
  //     .post("http://localhost:3002/api/order/add", data)
  //     .then((res) => {
  //       console.log(res);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Vui lòng đăng nhập</h2>
          <p className="text-gray-600 mb-4">Bạn cần đăng nhập để xem giỏ hàng</p>
          <Link
            to="/login"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="layout-content-container flex flex-col flex-1 container">
      <div className="flex flex-wrap gap-2 pb-4">
        <Link
          to={"/"}
          className="text-green-600 dark:text-primary/80 text-sm font-medium leading-normal"
        >
          Trang chủ
        </Link>
        <span className="text-gray-400 dark:text-gray-500 text-sm font-medium leading-normal">
          /
        </span>
        <span className="text-gray-800 dark:text-gray-200 text-sm font-medium leading-normal">
          Giỏ hàng
        </span>
      </div>
      <div className="flex flex-wrap justify-between items-center gap-3 pb-6">
        <p className="text-3xl font-black leading-tight tracking-[-0.033em] min-w-72">
          Giỏ hàng của bạn ({dataCart.length} sản phẩm)
        </p>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-100 dark:bg-gray-800 text-sm font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Tiếp tục mua sắm</span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="hidden sm:grid grid-cols-12 gap-4 uppercase text-xs font-bold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-2 px-4">
            <div className="col-span-6 flex items-center gap-4">
              <input
                defaultChecked
                className="form-checkbox h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-primary dark:text-primary-dark focus:ring-primary/50 dark:focus:ring-primary-dark/50 bg-gray-100 dark:bg-gray-700"
                type="checkbox"
                checked={dataCart.every((item) => item.checked)}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setDataCart((prev) =>
                    prev.map((item) => ({ ...item, checked }))
                  );
                }}
              />
              <label htmlFor="select-all">Chọn tất cả</label>
            </div>
            <span className="col-span-2 text-right">Giá</span>
            <span className="col-span-2 text-center">Số lượng</span>
            <span className="col-span-2 text-right">Tạm tính</span>
          </div>
          {dataCart.map((cart) => (
            <div
              key={cart.product_id}
              className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center bg-white dark:bg-gray-800/50 p-4 rounded-xl shadow-sm"
            >
              <div className="flex items-center gap-4 col-span-12 sm:col-span-6 w-full">
                <input
                  defaultChecked
                  className="form-checkbox h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-primary dark:text-primary-dark focus:ring-primary/50 dark:focus:ring-primary-dark/50 bg-gray-100 dark:bg-gray-700"
                  type="checkbox"
                  checked={cart.checked}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setDataCart((prev) =>
                      prev.map((p) =>
                        p.product_id === cart.product_id ? { ...p, checked } : p
                      )
                    );
                  }}
                />
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-16 sm:size-20 flex-shrink-0"
                  data-alt="Tai nghe không dây Bluetooth"
                  style={{
                    backgroundImage: `url("${cart.image}")`,
                  }}
                />
                <div className="flex flex-1 flex-col justify-center">
                  <p className="font-medium leading-normal">{cart.name}</p>
                  {/* <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
                    Màu: Đen
                  </p> */}
                </div>
              </div>
              <div className="col-span-12 sm:col-span-2 w-full text-right sm:text-right">
                <span className="sm:hidden text-xs font-bold uppercase text-gray-500 dark:text-gray-400">
                  Giá:
                </span>
                <span>${cart.price}</span>
              </div>
              <div className="col-span-12 sm:col-span-2 w-full flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    className="text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
                    onClick={() => {
                      const newQuantity = cart.quantity - 1;
                      if (newQuantity > 0) {
                        dispatch(decreaseQuantity(cart.product_id));
                        handleUpdateCart(cart.product_id, newQuantity);
                      }
                    }}
                  >
                    -
                  </button>
                  <input
                    className="text-base font-medium leading-normal w-12 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    type="number"
                    value={cart.quantity}
                    onChange={(e) => {
                      const newQuantity = Number(e.target.value);
                      if (newQuantity > 0) {
                        handleUpdateCart(cart.product_id, newQuantity);
                      }
                    }}
                  />
                  <button
                    className="text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
                    onClick={() => {
                      const newQuantity = cart.quantity + 1;
                      dispatch(addToCart(cart.product_id));
                      handleUpdateCart(cart.product_id, newQuantity);
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-2 w-full text-right font-bold">
                <span className="sm:hidden text-xs font-bold uppercase text-gray-500 dark:text-gray-400">
                  Tạm tính:
                </span>
                <span>${(cart.price * cart.quantity).toFixed(2)}</span>
              </div>
              <div className="col-span-12 sm:col-span-12 text-right -mt-2">
                <button
                  className="text-red-500 hover:text-red-700 dark:hover:text-red-400 text-sm font-medium flex items-center gap-1 ml-auto"
                  onClick={() => {
                    handleDeleteCartItem(cart.product_id);
                  }}
                >
                  <RiDeleteBin6Line className="text-base" />
                  Xóa
                </button>
              </div>
            </div>
          ))}
          {/* <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center bg-white dark:bg-gray-800/50 p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-4 col-span-12 sm:col-span-6 w-full">
              <input
                defaultChecked
                className="form-checkbox h-5 w-5 rounded border-gray-300 dark:border-gray-600 text-primary dark:text-primary-dark focus:ring-primary/50 dark:focus:ring-primary-dark/50 bg-gray-100 dark:bg-gray-700"
                type="checkbox"
              />
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-16 sm:size-20 flex-shrink-0"
                data-alt="Đồng hồ da cổ điển"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCNDWZY-2h4EO813VILzobTKQ-0uCflM373jl71e6reS5k9NmhUjSRtuyyMzDe6C0V_8Uwnt6LAt48bUz8hDPWcr6wE6RjCfMv7DfoWZwL1bm3e10o23t2_n5sO8D1V7j3bHWVG7dJqG-0JJBsVbRLuMCmqnw8BaBT6irUgs1hu13hXG6A3HhlTVOFGfgOsQbuxouXKEO4qaiRriiod9-A82ynmCXIWgdDUteQ98QPiG7vrIRPzDqEuxn3LiCtRpxMJlbcNPY8LLjs")',
                }}
              />
              <div className="flex flex-1 flex-col justify-center">
                <p className="font-medium leading-normal">Đồng hồ da cổ điển</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
                  Màu: Nâu, Size: 42mm
                </p>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-2 w-full text-right sm:text-right">
              <span className="sm:hidden text-xs font-bold uppercase text-gray-500 dark:text-gray-400">
                Giá:
              </span>
              <span className="line-through mr-2">$150.00</span>
              <span className="text-primary">$150.00</span>
            </div>
            <div className="col-span-12 sm:col-span-2 w-full flex justify-center">
              <div className="flex items-center gap-2">
                <button className="text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 cursor-pointer">
                  -
                </button>
                <input
                  className="text-base font-medium leading-normal w-8 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  type="number"
                  defaultValue={1}
                />
                <button className="text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 cursor-pointer">
                  +
                </button>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-2 w-full text-right font-bold">
              <span className="sm:hidden text-xs font-bold uppercase text-gray-500 dark:text-gray-400">
                Tạm tính:
              </span>
              <span>$150.00</span>
            </div>
            <div className="col-span-12 sm:col-span-12 text-right -mt-2">
              <button className="text-red-500 hover:text-red-700 dark:hover:text-red-400 text-sm font-medium flex items-center gap-1 ml-auto">
                <RiDeleteBin6Line className="text-base" />
                Xóa
              </button>
            </div>
          </div> */}
          {/* <div className="text-center py-20">
            <FiShoppingCart className="m-auto text-6xl text-gray-300 dark:text-gray-600" />
            <h2 className="mt-4 text-2xl font-bold">
              Giỏ hàng của bạn đang trống
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Trông có vẻ như bạn chưa thêm sản phẩm nào vào giỏ hàng.
            </p>
            <button className="mt-6 flex mx-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-black text-base font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Bắt đầu mua sắm</span>
            </button>
          </div> */}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl shadow-sm sticky top-8">
            <h3 className="text-lg font-bold border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
              Tóm tắt đơn hàng
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Tạm tính</span>
                <span>${total.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Giảm giá</span>
                <span>-$0.00</span>
              </div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>Tổng cộng</span>
                <span>${total}</span>
              </div>
            </div>
            <div className="mt-6">
              <label className="text-sm font-medium" htmlFor="promo-code">
                Mã giảm giá
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-800 dark:text-gray-200 focus:outline-0 focus:ring-1 focus:ring-primary/50 border-gray-300 dark:border-gray-600 bg-transparent h-10 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-3 text-sm"
                  id="promo-code"
                  placeholder="Nhập mã ở đây"
                />
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-gray-700 text-sm font-bold leading-normal tracking-[0.015em]">
                  <span className="truncate">Áp dụng</span>
                </button>
              </div>
            </div>
            <Link
              to="/order"
              state={{
                selectedProducts: dataCart
                  .filter((item) => item.checked)
                  .map((item) => item.product_id),
              }}
            >
              <button
                className="w-full mt-6 flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-4 bg-primary text-black text-base font-bold leading-normal tracking-[0.015em] disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={dataCart.filter((item) => item.checked).length === 0}
              >
                <span className="truncate">
                  Tiến hành đặt hàng (
                  {dataCart.filter((item) => item.checked).length})
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
