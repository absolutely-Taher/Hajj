"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
  token: null,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: function (state, action) {
      state.user = action.payload.data;
      state.token = action.payload.token;
    },
    resetUser: function (state) {
      state.user = {};
      state.token = null;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUser, resetUser } = authSlice.actions;

export default authSlice.reducer;
