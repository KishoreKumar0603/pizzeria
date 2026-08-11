import { getData, setData } from "./localStorage";
import { STORAGE_KEYS } from "./storageKeys";

export const saveCart = (userId, cartItems) => {
  const carts = getData(STORAGE_KEYS.CART) || {};

  carts[userId] = cartItems;

  setData(STORAGE_KEYS.CART, carts);
};

export const loadCart = (userId) => {
  const carts = getData(STORAGE_KEYS.CART) || {};

  return carts[userId] || [];
};
