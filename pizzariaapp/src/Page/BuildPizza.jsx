import { setTitle } from "../utils/helpers";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import IngredientRow from "../Components/IngredientRow";
import { toggleIngredient } from "../features/Ingredients/ingredientSlice";
import {  useState } from "react";
import BuildPizzaModal from "../Components/BuildPizzaModal";
const BuildPizza = () => {
  setTitle("Build Your Pizza");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { ingredients, selectedIngredients } = useSelector(
    (state) => state.ingredient,
  );

  const handleCheckboxChange = (ingredient) => {
    dispatch(toggleIngredient(ingredient));
  };

  const totalCost = selectedIngredients.reduce(
    (sum, item) => sum + item.price,
    0,
  );

  return (
    <div>
      <p className="mb-6 text-center text-gray-700">
        Pizzeria now gives you options to build your own pizza. Customize your
        pizza by choosing ingredients from the list given below.
      </p>
      <div className="mx-auto max-w-2xl py-1">
        <table className="w-full border border-gray-300">
          <tbody>
            {ingredients.map((ingredient, index) => (
              <IngredientRow
                key={ingredient.id}
                ingredient={ingredient}
                index={index}
                handleCheckboxChange={handleCheckboxChange}
                selectedIngredients={selectedIngredients}
              />
            ))}
          </tbody>
        </table>
        <div className="mt-6">
          <h2 className="text-3xl font-bold text-blue-900">
            Total Cost : {totalCost}
          </h2>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            className="rounded bg-black px-8 py-3 text-2xl font-semibold text-amber-400 hover:bg-gray-900 hover:cursor-pointer"
            onClick={() => {
              if (!isAuthenticated) {
                navigate("/auth/login");
                return;
              }

              if (selectedIngredients.length === 0) {
                alert("Please select at least one ingredient.");
                return;
              }

              setShowModal(true);
            }}
          >
            Build Ur Pizza
          </button>
        </div>
      </div>
      <BuildPizzaModal
        open={showModal}
        onClose={() => setShowModal(false)}
        selectedIngredients={selectedIngredients}
        totalCost={totalCost}
      />
    </div>
  );
};

export default BuildPizza;
