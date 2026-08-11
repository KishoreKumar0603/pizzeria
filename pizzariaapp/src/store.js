import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./features/auth/authSlice";
import cartReducer from "./features/cart/cartSlice";
import pizzaReducer from "./features/pizza/pizzaSlice";
import ingredientReducer from "./features/ingredients/ingredientSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    pizza: pizzaReducer,
    ingredient: ingredientReducer,
  },
});
