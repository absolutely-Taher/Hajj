"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  surplusRequests: [],
  error: null,
};

export const surplusRequestsSlice = createSlice({
  name: "surplusRequests",
  initialState,
  reducers: {
    setSurplusRequests: function (state, action) {
      state.orders = action.payload;
    },
    resetSurplusRequests: function (state) {
      state.surplusRequests = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setSurplusRequests, resetSurplusRequests } =
  surplusRequestsSlice.actions;

export default surplusRequestsSlice.reducer;
