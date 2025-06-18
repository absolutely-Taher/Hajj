"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mealsOrder: [],
  error: null,
};

export const mealsOrderSlice = createSlice({
  name: "mealsOrder",
  initialState,
  reducers: {
    setMealsOrder: function (state, action) {
      state.mealsOrder = action.payload;
    },
    resetMealsOrder: function (state) {
      state.mealsOrder = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setMealsOrder, resetMealsOrder } = mealsOrderSlice.actions;

export default mealsOrderSlice.reducer;
