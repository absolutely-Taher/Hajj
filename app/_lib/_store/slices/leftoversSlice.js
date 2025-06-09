"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  leftovers: [],
  error: null,
};

export const leftoversSlice = createSlice({
  name: "leftovers",
  initialState,
  reducers: {
    setLeftovers: function (state, action) {
      state.leftovers = action.payload;
    },
    resetLeftovers: function (state) {
      state.leftovers = {};
    },
  },
});

// Action creators are generated for each case reducer function
export const { setLeftovers, resetLeftovers } = leftoversSlice.actions;

export default leftoversSlice.reducer;
