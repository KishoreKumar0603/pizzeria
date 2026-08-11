import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../../utils/localStorage";
import { STORAGE_KEYS } from "../../utils/storageKeys";

const saveUserCart = (state) => {
  const currentUser = getData(STORAGE_KEYS.CURRENT_USER);

  if (!currentUser) return;

  const carts = getData(STORAGE_KEYS.CART) || {};

  carts[currentUser.id] = state.cartItems;

  setData(STORAGE_KEYS.CART, carts);
};
const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const calculateCartTotals = (state) => {
  state.totalQuantity = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  state.totalPrice = state.cartItems.reduce((sum, item) => {
    const extraPrice =
      item.extraIngredients?.reduce(
        (extraSum, ingredient) =>
          extraSum + ingredient.price * ingredient.quantity,
        0,
      ) || 0;

    return sum + (Number(item.price) + extraPrice) * item.quantity;
  }, 0);
};
const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart(state, action) {
      const pizza = action.payload;

      console.log(pizza);
      const existingPizza = state.cartItems.find(
        (item) => item.id === pizza.id,
      );

      if (existingPizza) {
        existingPizza.quantity += 1;
      } else {
        state.cartItems.push({
          ...pizza,
          quantity: 1,
          extraIngredients: [],
        });
      }

      calculateCartTotals(state);

      saveUserCart(state);
    },

    increaseQuantity(state, action) {
      const id = action.payload;

      const item = state.cartItems.find((item) => item.id === id);

      if (item) {
        item.quantity += 1;
      }

      calculateCartTotals(state);

      saveUserCart(state);
    },

    decreaseQuantity(state, action) {
      const id = action.payload;

      const item = state.cartItems.find((item) => item.id === id);

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.cartItems = state.cartItems.filter((item) => item.id !== id);
      }

      calculateCartTotals(state);

      saveUserCart(state);
    },

    removeFromCart(state, action) {
      const id = action.payload;

      state.cartItems = state.cartItems.filter((item) => item.id !== id);

      calculateCartTotals(state);

      saveUserCart(state);
    },

    clearCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      saveUserCart(state);
    },
    setCart(state, action) {
      state.cartItems = action.payload;

      calculateCartTotals(state);

      saveUserCart(state);
    },
    customizePizza(state, action) {
      const { pizzaId, ingredients } = action.payload;

      const pizza = state.cartItems.find((item) => item.id === pizzaId);

      if (!pizza) return;

      pizza.extraIngredients = ingredients;

      calculateCartTotals(state);

      saveUserCart(state);
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  setCart,
  customizePizza
} = cartSlice.actions;

export default cartSlice.reducer;
