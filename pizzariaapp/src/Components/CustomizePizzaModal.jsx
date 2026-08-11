import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import ingredientsData from "../assets/data/ingredients.json";
import { customizePizza } from "../features/cart/cartSlice";

const CustomizePizzaModal = ({ open, onClose, pizza }) => {
  const dispatch = useDispatch();

  const [ingredients, setIngredients] = useState([]);
  const cancelAdding = () => {
    const data = ingredientsData.map((ingredient) => {
      const existing = pizza.extraIngredients?.find(
        (item) => item.id === ingredient.id,
      );

      return {
        ...ingredient,
        checked: !!existing,
        quantity: existing ? existing.quantity : 1,
      };
    });

    setIngredients(data);

    onClose();
  };
  useEffect(() => {
    if (!pizza) return;

    const data = ingredientsData.map((ingredient) => {
      const existing = pizza.extraIngredients?.find(
        (item) => item.id === ingredient.id,
      );

      return {
        ...ingredient,
        checked: !!existing,
        quantity: existing ? existing.quantity : 1,
      };
    });

    setIngredients(data);
  }, [pizza]);

  const toggleIngredient = (id) => {
    setIngredients((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              checked: !item.checked,
            }
          : item,
      ),
    );
  };

  const increaseQuantity = (id) => {
    setIngredients((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setIngredients((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item,
      ),
    );
  };

  const total = useMemo(() => {
    return ingredients.reduce((sum, item) => {
      if (!item.checked) return sum;

      return sum + item.price * item.quantity;
    }, 0);
  }, [ingredients]);

  const handleSave = () => {
    const selected = ingredients
      .filter((item) => item.checked)
      .map((item) => ({
        id: item.id,
        tname: item.tname,
        price: item.price,
        quantity: item.quantity,
      }));

    dispatch(
      customizePizza({
        pizzaId: pizza.id,
        ingredients: selected,
      }),
    );

    onClose();
  };

  if (!open || !pizza) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-3xl rounded-lg bg-white p-6">
        <h2 className="mb-6 text-3xl font-semibold">Customize {pizza.name}</h2>

        <div className="max-h-[60vh] overflow-y-auto">
          <table className="w-full border">
            <tbody>
              {ingredients.map((ingredient) => (
                <tr key={ingredient.id} className="border-b">
                  <td className="w-28 p-2">
                    <img
                      src={ingredient.image}
                      alt={ingredient.tname}
                      className="h-16 w-16 object-cover"
                    />
                  </td>

                  <td>
                    <div className="font-semibold">{ingredient.tname}</div>

                    <div className="text-gray-500">₹{ingredient.price}</div>
                  </td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={ingredient.checked}
                      onChange={() => toggleIngredient(ingredient.id)}
                    />
                  </td>

                  <td>
                    {ingredient.checked && (
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => decreaseQuantity(ingredient.id)}
                          className="rounded bg-gray-500 px-3 py-1 text-white"
                        >
                          -
                        </button>

                        <span>{ingredient.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(ingredient.id)}
                          className="rounded bg-gray-500 px-3 py-1 text-white"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Extra Cost : ₹{total}</h2>

          <div className="flex gap-4">
            <button
              onClick={cancelAdding}
              className="rounded bg-gray-500 px-5 py-2 text-white"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="rounded bg-amber-500 px-5 py-2 font-semibold text-white"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CustomizePizzaModal;
