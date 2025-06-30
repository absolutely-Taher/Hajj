"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  system: {},
  error: null,
};

export const systemSlice = createSlice({
  name: "system",
  initialState,
  reducers: {
    setSystem: function (state, action) {
      state.system = action.payload;
      state.token = action.payload.token;
    },
    resetSystem: function (state) {
      state.system = {};
      state.token = null;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSystem, resetSystem } = systemSlice.actions;

export default systemSlice.reducer;
