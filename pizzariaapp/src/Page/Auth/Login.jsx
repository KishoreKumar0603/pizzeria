import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import { login, clearMessages } from "../../features/auth/authSlice";
import { setTitle } from "../../utils/helpers";
import { loadCart } from "../../utils/cartStorage";
import { setCart } from "../../features/cart/cartSlice";

const Login = () => {
  setTitle("Login");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, success, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isAuthenticated) {
      const currentUser = JSON.parse(
        localStorage.getItem("pizzeria_current_user"),
      );

      const cart = loadCart(currentUser.id);

      dispatch(setCart(cart));

      navigate("/");

      dispatch(clearMessages());
    }
  }, [isAuthenticated, navigate, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearMessages());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      alert("Email is required.");
      return;
    }

    if (!emailRegex.test(formData.email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!formData.password.trim()) {
      alert("Password is required.");
      return;
    }

    dispatch(login(formData));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>

          <p className="mt-2 text-gray-500">
            Login to continue ordering your favourite pizzas
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-md bg-red-100 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-md bg-green-100 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition invalid:border-red-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition invalid:border-red-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <p
              onClick={() => alert("comming soon")}
              className="text-sm text-amber-600 hover:underline hover:cursor-pointer"
            >
              Forgot Password?
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 py-3 text-lg font-semibold text-white transition duration-200 hover:bg-amber-600"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/auth/register"
            className="font-semibold text-amber-600 hover:underline"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
