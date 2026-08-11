import { createSlice } from "@reduxjs/toolkit";
import pizzas from "../../assets/data/pizzas.json";

const initialState = {
  pizzas,
};

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {},
});

export default pizzaSlice.reducer;