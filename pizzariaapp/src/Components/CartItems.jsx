import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import CustomizePizzaModal from "./CustomizePizzaModal";

const CartItem = ({ pizza }) => {
  const dispatch = useDispatch();

  const [showCustomize, setShowCustomize] = useState(false);
  const [showExtras, setShowExtras] = useState(false);

  const extraPrice =
    pizza.extraIngredients?.reduce(
      (sum, ingredient) => sum + ingredient.price * ingredient.quantity,
      0,
    ) || 0;

  const itemTotal = (Number(pizza.price) + extraPrice) * pizza.quantity;

  return (
    <>
      <div className="flex items-center justify-between border-b border-gray-400 px-5 py-4">
        <div className="flex items-start gap-5">
          <img
            src={pizza.image}
            alt={pizza.name}
            className="h-20 w-20 rounded object-cover"
          />

          <div
            className={`mt-1 flex h-5 w-5 items-center justify-center border-2 ${
              pizza.type === "veg" ? "border-green-600" : "border-red-600"
            }`}
          >
            <div
              className={`h-3 w-3 rounded-full ${
                pizza.type === "veg" ? "bg-green-600" : "bg-red-600"
              }`}
            />
          </div>

          <div>
            <h2 className="text-2xl font-semibold">{pizza.name}</h2>

            <p className="text-gray-600">₹{pizza.price}</p>

            <button
              onClick={() => setShowCustomize(true)}
              className="mt-2 text-sm font-medium text-amber-600 hover:underline"
            >
              Customize Pizza
            </button>

            {pizza.extraIngredients?.length > 0 && (
              <div className="relative mt-2">
                <button
                  onClick={() => setShowExtras((prev) => !prev)}
                  className="text-sm font-medium text-gray-600 hover:underline"
                >
                  {showExtras ? "Hide Extras" : "Show Extras"}
                </button>

                {showExtras && (
                  <div className="absolute left-0 top-8 z-50 w-72 rounded-lg border border-gray-200 bg-white p-4 shadow-xl">
                    <h3 className="mb-3 font-semibold">Added Ingredients</h3>

                    <div className="space-y-2">
                      {pizza.extraIngredients.map((ingredient) => (
                        <div
                          key={ingredient.id}
                          className="flex justify-between text-sm"
                        >
                          <span>
                            {ingredient.tname} × {ingredient.quantity}
                          </span>

                          <span>₹{ingredient.price * ingredient.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <hr className="my-3" />

                    <div className="flex justify-between font-semibold">
                      <span>Extra Cost</span>

                      <span>₹{extraPrice}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex overflow-hidden rounded">
            <button
              onClick={() => dispatch(decreaseQuantity(pizza.id))}
              className="bg-gray-500 px-4 py-2 text-xl font-bold text-white hover:bg-gray-700"
            >
              -
            </button>

            <div className="flex w-12 items-center justify-center border-y text-gray-500">
              {pizza.quantity}
            </div>

            <button
              onClick={() => dispatch(increaseQuantity(pizza.id))}
              className="bg-gray-500 px-4 py-2 text-xl font-bold text-white hover:bg-gray-700"
            >
              +
            </button>
          </div>

          <div className="w-32 text-right text-2xl font-bold">
            ₹{itemTotal.toFixed(2)}
          </div>

          <button
            onClick={() => dispatch(removeFromCart(pizza.id))}
            className="text-red-500 hover:text-red-700"
          >
            <FaTrash size={20} />
          </button>
        </div>
      </div>

      <CustomizePizzaModal
        open={showCustomize}
        onClose={() => setShowCustomize(false)}
        pizza={pizza}
      />
    </>
  );
};

export default CartItem;
