"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  error: null,
};

export const productsCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setProductsCart: function (state, action) {
      state.cart = action.payload;
    },
    resetProductsCart: function (state) {
      state.cart = {};
    },
  },
});

// Action creators are generated for each case reducer function
export const { setProductsCart, resetProductsCart } = productsCart.actions;

export default productsCart.reducer;
