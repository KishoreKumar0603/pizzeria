import { setTitle } from "../utils/helpers";
import PizzaCart from "../Components/PIzzaCart";
import { useSelector } from "react-redux";
const OrderPizza = () => {
  setTitle("Order Pizza");
  const { pizzas } = useSelector((state) => state.pizza);
  return (
    <div
      className="flex flex-wrap
    "
    >
      {pizzas.map((pizza) => (
        <PizzaCart pizza={pizza} key={pizza.id}/>
      ))}
    </div>
  );
};

export default OrderPizza;
