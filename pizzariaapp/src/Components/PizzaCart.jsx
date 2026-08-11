import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";

const PizzaCart = ({ pizza }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <div className="cart h-75 w-170  flex p-1 border border-gray-300 rounded-sm mb-4 mr-2 overflow-hidden">
      <div className="w-1/4 flex flex-col items-center ">
        <h1 className="font-semibold text-center">{pizza.name}</h1>
        <div
          title={pizza.type === "veg" ? "Veg" : "NonVeg"}
          className={`h-5 w-5 ${pizza.type === "veg" ? `bg-green-700` : `bg-red-700`}`}
        ></div>
        <p className="mt-13 font-semibold">₹{pizza.price}.00</p>
      </div>
      <div className="w-2/4 text-[1.1rem]">
        <p className="mb-3 text-gray-700">{pizza.description}</p>
        <p className="mb-3 text-gray-700">
          <span className="font-semibold text-black">Ingredients:</span>{" "}
          {pizza.ingredients.join(",")}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold text-black">Toppings:</span>{" "}
          {pizza.topping.join(",")}
        </p>
      </div>
      <div className="w-1/4 flex flex-col items-center">
        <img src={pizza.image} alt={`${pizza.name.split(" ").join("")}.jpg`} />
        <button
          type="button"
          className="bg-amber-400 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-amber-500 rounded hover:cursor-pointer"
          onClick={() => 
            isAuthenticated
              ? dispatch(addToCart(pizza))
              : navigate("/auth/login")
          }
        >
          {" "}
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PizzaCart;
