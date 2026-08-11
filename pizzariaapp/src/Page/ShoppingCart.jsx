import { useSelector } from "react-redux";
import CartItem from "../Components/CartItems";
import OrderSummary from "../Components/OrderSummary";
import { setTitle } from "../utils/helpers";

const ShoppingCart = () => {
  setTitle("Shopping Cart");

  const { cartItems, totalPrice } = useSelector((state) => state.cart);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 py-8 lg:flex-row">
      <div className="flex-1 rounded border border-gray-300 bg-white cart-shadow">
        <div className="border-b px-6 py-4 bg-gray-200">
          <h1 className="text-4xl ">My Cart</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="py-16 text-center text-xl text-gray-500">
            Your cart is empty.
          </div>
        ) : (
          <>
            <div className="px-4">
              {cartItems.map((pizza) => (
                <CartItem key={pizza.id} pizza={pizza} />
              ))}
            </div>

            <div className="px-6 py-5 text-right text-2xl">
              <span >Sub Total :</span>

              <span className="ml-3">
                ₹{totalPrice.toFixed(2)}
              </span>
            </div>
          </>
        )}
      </div>

      <OrderSummary />
    </div>
  );
};

export default ShoppingCart;
