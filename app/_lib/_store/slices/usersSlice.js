"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  error: null,
};

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: function (state, action) {
      state.users = action.payload;
    },
    resetUsers: function (state) {
      state.users = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUsers, resetUsers } = usersSlice.actions;

export default usersSlice.reducer;
