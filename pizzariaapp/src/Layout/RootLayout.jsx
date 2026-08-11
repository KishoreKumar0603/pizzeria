import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { loadCart } from "../utils/cartStorage";
import { setCart } from "../features/cart/cartSlice";
const Layout = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.auth);

  useEffect(() => {
    if (currentUser) {
      const cart = loadCart(currentUser.id);
      dispatch(setCart(cart));
    }
  }, [currentUser, dispatch]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 px-18 pt-5 text-[1.2rem]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
