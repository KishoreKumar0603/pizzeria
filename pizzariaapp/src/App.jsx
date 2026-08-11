import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import RootLayout from "./Layout/RootLayout";
import Home from "./Page/Home";
import OrderPizza from "./Page/OrderPizza";
import BuildPizza from "./Page/BuildPizza";
import ShoppingCart from "./Page/ShoppingCart";
import Login from "./Page/Auth/Login";
import Register from "./Page/Auth/Register";
import ProtectedRoute from "./Components/ProtectedRoute"

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/order-pizza" element={<OrderPizza />} />
        <Route path="/build-pizza" element={<BuildPizza />} />
        <Route
          path="/shopping-cart"
          element={
            <ProtectedRoute>
              <ShoppingCart />
            </ProtectedRoute>
          }
        />
      </Route>
    </>,
  ),
);
function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
