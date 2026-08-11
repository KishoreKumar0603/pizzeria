import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import ingredientsData from "../assets/data/ingredients.json";
import { FaChevronDown } from "react-icons/fa";
import { useState } from "react";
import OrderSuccessModal from "./OrderSuccessModal";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const { cartItems, totalPrice } = useSelector((state) => state.cart);

  const ingredientPriceMap = Object.fromEntries(
    ingredientsData.map((ingredient) => [ingredient.tname, ingredient.price]),
  );

  const ingredientSummary = {};

  cartItems.forEach((pizza) => {
    if (pizza.topping) {
      pizza.topping.forEach((topping) => {
        const price = ingredientPriceMap[topping];

        if (price === undefined) return;

        if (!ingredientSummary[topping]) {
          ingredientSummary[topping] = {
            count: 0,
            price,
          };
        }

        ingredientSummary[topping].count += pizza.quantity;
      });
    }

    if (pizza.extraIngredients?.length > 0) {
      pizza.extraIngredients.forEach((ingredient) => {
        if (!ingredientSummary[ingredient.tname]) {
          ingredientSummary[ingredient.tname] = {
            count: 0,
            price: ingredient.price,
          };
        }

        ingredientSummary[ingredient.tname].count +=
          ingredient.quantity * pizza.quantity;
      });
    }
  });

  const ingredientCost = Object.values(ingredientSummary).reduce(
    (sum, ingredient) => sum + ingredient.price * ingredient.count,
    0,
  );
  const grandTotal = totalPrice;

  return (
    <div className="h-fit w-full lg:w-80">
      <div className="rounded border border-gray-300 bg-white cart-shadow">
        <div className="border-b bg-gray-200 px-5 py-4">
          <h2 className="text-3xl ">The total amount of</h2>
        </div>

        <div className="space-y-5 px-5 py-5">
          <div className="flex justify-between text-xl text-gray-600">
            <span>Pizza</span>

            <span>
              ₹
              {cartItems
                .reduce(
                  (sum, pizza) => sum + Number(pizza.price) * pizza.quantity,
                  0,
                )
                .toFixed(2)}
            </span>
          </div>

          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between text-xl text-gray-600">
              <div className="flex items-center gap-1">
                <span>Ingredients</span>

                <FaChevronDown className="transition-transform duration-200 group-open:rotate-180 size-4" />
              </div>

              <span>₹{ingredientCost.toFixed(2)}</span>
            </summary>

            <div className="mt-4 space-y-3">
              {Object.entries(ingredientSummary).map(([name, item]) => (
                <div
                  key={name}
                  className="flex justify-between text-[1rem] text-gray-500"
                >
                  <span>
                    {name} × {item.count}
                  </span>

                  <span>₹{(item.price * item.count).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </details>

          <hr className="text-gray-500" />

          <div className="flex gap-1 justify-end text-2xl font-semibold">
            <span>Total :</span>

            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-around">
        <button
          onClick={() => {
            if (cartItems.length === 0) {
              alert("Your cart is empty.");
              return;
            }

            setShowModal(true);
          }}
          className="rounded bg-amber-400 px-12 py-3 font-semibold text-black hover:bg-amber-500 hover:cursor-pointer"
        >
          Pay
        </button>
        <button
          onClick={() => dispatch(clearCart())}
          className="rounded bg-gray-800 px-13 py-3 font-semibold text-white hover:cursor-pointer hover:bg-black"
        >
          Clear
        </button>
      </div>
      <OrderSuccessModal
        open={showModal}
        onClose={() => {
          dispatch(clearCart());
          setShowModal(false);
        }}
      />
    </div>
  );
};

export default OrderSummary;
