import { Route, Routes } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import PaymentRoutes from "./PaymentRoutes";
import UserInfoRoutes from "./UserInfoRoutes";

import HomePage from "../pages/home/HomePage";
import CartPage from "../pages/cart/CartPage";
import CategoryPage from "../pages/category/CategoryPage";
import ProductDetailPage from "../pages/product/ProductDetailPage";
import OrderPage from "../pages/order/OrderPage";

function MainRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/category" element={<CategoryPage />} />
        <Route path="/info/*" element={<UserInfoRoutes />} />
        <Route path="/payment/*" element={<PaymentRoutes />} />
        <Route path="/detail" element={<ProductDetailPage />} />
      </Route>
    </Routes>
  );
}

export default MainRoutes;
