import { createSlice } from "@reduxjs/toolkit";
import ingredients from "../../assets/data/ingredients.json";

const initialState = {
  ingredients,
  selectedIngredients: [],
};

const ingredientSlice = createSlice({
  name: "ingredient",
  initialState,

  reducers: {
    toggleIngredient(state, action) {
      const ingredient = action.payload;

      const exists = state.selectedIngredients.find(
        (item) => item.id === ingredient.id,
      );

      if (exists) {
        state.selectedIngredients = state.selectedIngredients.filter(
          (item) => item.id !== ingredient.id,
        );
      } else {
        state.selectedIngredients.push(ingredient);
      }
    },

    clearSelectedIngredients(state) {
      state.selectedIngredients = [];
    },
  },
});

export const { toggleIngredient, clearSelectedIngredients } = ingredientSlice.actions;

export default ingredientSlice.reducer;
