"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  surplusOrder: [],
  error: null,
};

export const surplusOrderSlice = createSlice({
  name: "surplusOrder",
  initialState,
  reducers: {
    setSurplusOrder: function (state, action) {
      state.surplusOrder = action.payload;
    },
    resetSurplusOrder: function (state) {
      state.surplusOrder = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSurplusOrder, resetSurplusOrder } = surplusOrderSlice.actions;

export default surplusOrderSlice.reducer;
