"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  error: null,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: function (state, action) {
      state.products = action.payload;
    },
    resetProducts: function (state) {
      state.products = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setProducts, resetProducts } = productsSlice.actions;

export default productsSlice.reducer;
