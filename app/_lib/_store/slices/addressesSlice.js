"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addresses: [],
  error: null,
};

export const addressesSlice = createSlice({
  name: "addresses",
  initialState,
  reducers: {
    setAddresses: function (state, action) {
      state.addresses = action.payload;
    },
    resetAddresses: function (state) {
      state.addresses = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setAddresses, resetAddresses } = addressesSlice.actions;

export default addressesSlice.reducer;
