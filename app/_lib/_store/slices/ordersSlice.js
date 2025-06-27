"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: {
    mealsOrders: [],
    productsOrders: [],
    surplusOrders: [],
  },
  error: null,
};

export const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setOrders: function (state, action) {
      state.orders = action.payload;
    },
    resetOrders: function (state) {
      state.orders = {
        mealsOrders: [],
        productsOrders: [],
        surplusOrders: [],
      };
    },
  },
});

// Action creators are generated for each case reducer function
export const { setOrders, resetOrders } = ordersSlice.actions;

export default ordersSlice.reducer;
