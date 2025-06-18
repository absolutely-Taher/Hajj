"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  meals: [],
  error: null,
};

export const mealsSlice = createSlice({
  name: "meals",
  initialState,
  reducers: {
    setMeals: function (state, action) {
      state.meals = action.payload;
    },
    resetMeals: function (state) {
      state.meals = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setMeals, resetMeals } = mealsSlice.actions;

export default mealsSlice.reducer;
