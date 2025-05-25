"use client";

import { createSlice } from "@reduxjs/toolkit";
//createAsyncThunk,  import { getUser as getUserAPI, login as loginAPI } from "../../api/authAPI";

// export const getUser = createAsyncThunk("auth/user", getUserAPI);
// export const login = createAsyncThunk("auth/login", loginAPI);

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
  },
});

// Action creators are generated for each case reducer function
export const { setUser } = authSlice.actions;

export default authSlice.reducer;
