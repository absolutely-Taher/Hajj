"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  surplus: [],
  error: null,
};

export const surplusSlice = createSlice({
  name: "surplus",
  initialState,
  reducers: {
    setSurplus: function (state, action) {
      state.surplus = action.payload;
    },
    resetSurplus: function (state) {
      state.surplus = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSurplus, resetSurplus } = surplusSlice.actions;

export default surplusSlice.reducer;
