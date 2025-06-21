"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  requests: [],
  error: null,
};

export const requestsSlice = createSlice({
  name: "requests",
  initialState,
  reducers: {
    setRequests: function (state, action) {
      state.requests = action.payload;
    },
    resetRequests: function (state) {
      state.requests = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setRequests, resetRequests } = requestsSlice.actions;

export default requestsSlice.reducer;
