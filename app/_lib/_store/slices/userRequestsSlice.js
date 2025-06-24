"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userRequests: [],
  error: null,
};

export const userRequestsSlice = createSlice({
  name: "userRequests",
  initialState,
  reducers: {
    setUserRequests: function (state, action) {
      state.userRequests = action.payload;
    },
    resetUserRequests: function (state) {
      state.userRequests = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUserRequests, resetUserRequests } = userRequestsSlice.actions;

export default userRequestsSlice.reducer;
