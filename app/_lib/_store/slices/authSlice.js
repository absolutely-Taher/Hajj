"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: function (state, action) {
      state.user = action.payload;
    },
    resetUser: function (state) {
      state.user = {};
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUser, resetUser } = authSlice.actions;

export default authSlice.reducer;
