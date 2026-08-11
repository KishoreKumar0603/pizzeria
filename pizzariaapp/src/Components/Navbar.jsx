import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Logo from "../assets/images/Logo.png";

import { GiShoppingCart } from "react-icons/gi";
import { FaChevronDown, FaSignOutAlt } from "react-icons/fa";

import { logout } from "../features/auth/authSlice";
import { clearCart } from "../features/cart/cartSlice";

const navItems = [
  {
    name: "Order Pizza",
    path: "/order-pizza",
  },
  {
    name: "Build Your Pizza",
    path: "/build-pizza",
  },
];

const getNavItemClass = ({ isActive }) =>
  `transition-colors duration-200 ${
    isActive ? "text-white" : "text-gray-400 hover:text-white"
  }`;

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const dropdownRef = useRef(null);

  const [showDropdown, setShowDropdown] = useState(false);

  const { isAuthenticated, currentUser } = useSelector((state) => state.auth);

  const { cartItems } = useSelector((state) => state.cart);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());

    setShowDropdown(false);

    navigate("/auth/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-black shadow-md">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <NavLink to="/" className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white">Pizzeria</h1>

            <img src={Logo} alt="Pizzeria Logo" className="h-10 w-auto" />
          </NavLink>

          <ul className="flex items-center gap-8 font-medium">
            {navItems.map((navItem) => (
              <li key={navItem.path}>
                <NavLink to={navItem.path} className={getNavItemClass}>
                  {navItem.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-6">
          {isAuthenticated && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setShowDropdown((prev) => !prev)}
                className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-1 transition hover:bg-gray-800"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-500 text-xl font-bold text-white">
                  {currentUser.fullName.charAt(0)}
                </div>

                <span className="font-semibold text-gray-300">
                  {currentUser.fullName}
                </span>

                <FaChevronDown
                  className={`text-gray-300 transition-transform duration-300 ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute right-0 top-14 z-50 w-50 overflow-hidden rounded-lg bg-white shadow-2xl transition-all duration-200 ${
                  showDropdown
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                }`}
              >
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-red-600 transition hover:bg-red-50"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </div>
            </div>
          )}

          {isAuthenticated ? (
            <NavLink
              to="/shopping-cart"
              className="relative flex items-center gap-2 rounded-md bg-amber-400 px-4 py-2 font-medium text-white transition hover:bg-amber-500"
            >
              <GiShoppingCart size={22} />

              <span>Shopping Cart</span>

              {cartItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                  {cartItems.length}
                </span>
              )}
            </NavLink>
          ) : (
            <NavLink
              to="/auth/login"
              className="rounded-md bg-amber-400 px-4 py-2 font-medium text-white transition hover:bg-amber-500"
            >
              Login / Signup
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
