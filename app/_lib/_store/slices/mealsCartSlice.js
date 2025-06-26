"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: {},
  error: null,
};

export const mealsCartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setMealsCart: function (state, action) {
      state.cart = action.payload;
    },
    resetMealsCart: function (state) {
      state.cart = {};
    },
  },
});

// Action creators are generated for each case reducer function
export const { setMealsCart, resetMealsCart } = mealsCartSlice.actions;

export default mealsCartSlice.reducer;
