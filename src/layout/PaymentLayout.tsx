import { Outlet } from "react-router-dom";
import HeaderPay from "./header_pay/HeaderPay";

function PaymentLayout() {
  return (
    <div className="container p-10 ">
      <HeaderPay />
      <div className="mr-20 ml-20">
        <Outlet />
      </div>
    </div>
  );
}

export default PaymentLayout;
