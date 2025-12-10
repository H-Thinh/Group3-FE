import { Outlet, useLocation } from "react-router-dom";
import Header from "./header/Header";
import Footer from "./footer/Footer";

function MainLayout() {
  const location = useLocation();

  const noLayoutRoutes = ["/login", "/register", "/forgot-password"];

  const hideLayout = noLayoutRoutes.includes(location.pathname);

  return (
    <div>
      {!hideLayout && <Header />}
      <div className="pt-8 pb-10 bg-background-light">
        <Outlet />
      </div>
      {!hideLayout && <Footer />}
    </div>
  );
}

export default MainLayout;
