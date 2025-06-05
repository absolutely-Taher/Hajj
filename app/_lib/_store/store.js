"use client";

import { configureStore } from "@reduxjs/toolkit";
import autReducer from "./slices/authSlice";
import productsReducer from "./slices/productsSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      auth: autReducer,
      products: productsReducer,
    },
    preloadedState,
  });
}
