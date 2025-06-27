"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  productsOrder: [],
  error: null,
};

export const productsOrderSlice = createSlice({
  name: "productsOrder",
  initialState,
  reducers: {
    setProductsOrder: function (state, action) {
      state.productsOrder = action.payload;
    },
    resetProductsOrder: function (state) {
      state.productsOrder = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setProductsOrder, resetProductsOrder } =
  productsOrderSlice.actions;

export default productsOrderSlice.reducer;
