import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { RootState } from "../../store/store";
import { cartService } from "../../services/cartService";
import { orderService } from "../../services/orderService";

interface CartItem {
  product_id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

function OrderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState(user?.email || "");

  // Lấy danh sách product_id đã chọn từ CartPage
  const selectedProductIds = (location.state as any)?.selectedProducts || [];

  useEffect(() => {
    if (!user) {
      alert("Vui lòng đăng nhập để đặt hàng");
      navigate("/login");
      return;
    }

    loadCartItems();
  }, [user]);

  const loadCartItems = async () => {
    if (!user) return;

    try {
      // Lấy cart của user
      const cartResponse = await cartService.getCartByUserId(user.id);
      const cart = cartResponse.cart;

      // Lấy items trong cart
      const itemsResponse = await cartService.getCarts(cart.id, user.id);
      setCartItems(itemsResponse.cart);
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  };

  // Lọc ra các sản phẩm đã chọn (dựa vào selectedProductIds từ CartPage)
  const selectedItems = cartItems.filter((item) =>
    selectedProductIds.includes(item.product_id)
  );

  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCreateOrder = async () => {
    if (selectedItems.length === 0) {
      alert("Vui lòng chọn ít nhất một sản phẩm!");
      return;
    }

    if (!userEmail) {
      alert("Vui lòng nhập email để nhận xác nhận đơn hàng!");
      return;
    }

    try {
      setLoading(true);

      if (!user) return;

      const orderItems = selectedItems.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
      }));

      await orderService.createOrder(
        user.id,
        totalAmount,
        "pending",
        "unpaid",
        orderItems
      );

      alert("Đặt hàng thành công! Vui lòng kiểm tra email để xác nhận.");
      navigate("/");
    } catch (error: any) {
      console.error("Error creating order:", error);
      alert(error.response?.data?.message || "Lỗi khi đặt hàng!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex gap-2 pb-4">
          <Link to="/" className="text-blue-600 text-sm font-medium">
            Trang chủ
          </Link>
          <span className="text-gray-400 text-sm">/</span>
          <Link to="/cart" className="text-blue-600 text-sm font-medium">
            Giỏ hàng
          </Link>
          <span className="text-gray-400 text-sm">/</span>
          <span className="text-gray-800 text-sm font-medium">Đặt hàng</span>
        </div>

        <h1 className="text-3xl font-bold mb-8">Xác nhận đơn hàng</h1>

        {selectedItems.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow text-center">
            <p className="text-gray-600 mb-4">
              Bạn chưa chọn sản phẩm nào để đặt hàng
            </p>
            <Link
              to="/cart"
              className="inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Quay lại giỏ hàng
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Danh sách sản phẩm */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">
                  Sản phẩm đã chọn ({selectedItems.length})
                </h2>

                <div className="space-y-4">
                  {selectedItems.map((item) => (
                    <div
                      key={item.product_id}
                      className="flex gap-4 p-4 border border-gray-200 rounded-lg"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">
                          Số lượng: {item.quantity}
                        </p>
                        <p className="text-blue-600 font-semibold mt-2">
                          ${item.price} x {item.quantity} = $
                          {item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Thông tin giao hàng */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">
                  Thông tin nhận hàng
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email nhận xác nhận <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Email này sẽ nhận thông tin xác nhận đơn hàng
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tóm tắt đơn hàng */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow sticky top-8">
                <h2 className="text-xl font-semibold mb-4">Tóm tắt đơn hàng</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tạm tính</span>
                    <span className="font-semibold">${totalAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phí vận chuyển</span>
                    <span className="font-semibold">$0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Giảm giá</span>
                    <span className="font-semibold">-$0</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Tổng cộng</span>
                    <span className="text-blue-600">${totalAmount}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleCreateOrder}
                    disabled={loading || !userEmail}
                    className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                  >
                    {loading ? "Đang xử lý..." : "Đặt hàng"}
                  </button>

                  <Link
                    to="/cart"
                    className="block w-full text-center border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                  >
                    Quay lại giỏ hàng
                  </Link>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-sm mb-2">
                    Lưu ý khi đặt hàng:
                  </h3>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Email xác nhận sẽ được gửi ngay sau khi đặt hàng</li>
                    <li>• Số lượng sản phẩm trong kho sẽ được trừ tự động</li>
                    <li>• Đơn hàng sẽ được xử lý trong 24h</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderPage;
