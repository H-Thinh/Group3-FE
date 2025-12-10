import { Route, Routes } from "react-router-dom";

import PaymentLayout from "../layout/PaymentLayout";

import Info from "../pages/user_info/InfoPage";
import PayPage from "../pages/payment/PayPage";
import OrderConfirmPage from "../pages/payment/OrderConfirmPage";
import DeliveryInfoPage from "../pages/payment/DeliveryInfoPage";

function PaymentRoutes() {
  return (
    <Routes>
      <Route element={<PaymentLayout />}>
        <Route path="/" element={<DeliveryInfoPage />} />
        <Route path="/pay" element={<PayPage />} />
        <Route path="/confirm" element={<OrderConfirmPage />} />
      </Route>
    </Routes>
  );
}

export default PaymentRoutes;
