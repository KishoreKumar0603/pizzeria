import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";
import { clearSelectedIngredients } from "../features/Ingredients/ingredientSlice";

const BuildPizzaModal = ({ open, onClose, selectedIngredients, totalCost }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [pizzaName, setPizzaName] = useState("");

  if (!open) return null;

  const handleAddPizza = () => {
    if (!pizzaName.trim()) {
      alert("Please enter pizza name.");
      return;
    }

    const customPizza = {
      id: crypto.randomUUID(),

      name: pizzaName,

      type: "custom",

      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",

      description: "Customized Pizza",

      ingredients: ["Pizza Dough", "Pizza Sauce", "Mozzarella Cheese"],

      topping: selectedIngredients.map((item) => item.tname),

      price: totalCost,

      quantity: 1,

      isCustom: true,
    };

    dispatch(addToCart(customPizza));

    dispatch(clearSelectedIngredients());

    setPizzaName("");

    onClose();

    navigate("/shopping-cart");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-2xl">
        <h2 className="mb-6 text-3xl font-bold">Build Your Pizza</h2>

        <div className="mb-5">
          <label className="mb-2 block font-semibold">Pizza Name</label>

          <input
            type="text"
            value={pizzaName}
            onChange={(e) => setPizzaName(e.target.value)}
            placeholder="Custom Special"
            className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-amber-500"
          />
        </div>

        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold">Selected Ingredients</h3>

          <div className="flex flex-wrap gap-2">
            {selectedIngredients.map((item) => (
              <span
                key={item.id}
                className="rounded-full bg-amber-100 px-3 py-1 text-sm"
              >
                {item.tname}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-8 text-2xl font-bold">
          Total Price : ₹{totalCost}
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="rounded bg-gray-500 px-5 py-2 text-white hover:bg-gray-600"
          >
            Cancel
          </button>

          <button
            onClick={handleAddPizza}
            className="rounded bg-amber-500 px-5 py-2 font-semibold text-white hover:bg-amber-600"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuildPizzaModal;
