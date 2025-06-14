"use client";

import { configureStore } from "@reduxjs/toolkit";
import addressesReducer from "./slices/addressesSlice";
import autReducer from "./slices/authSlice";
import leftoversReducer from "./slices/leftoversSlice";
import mealsReducer from "./slices/mealsSlice";
import ordersReducer from "./slices/ordersSlice";
import productsCartReducer from "./slices/productsCartSlice";
import productsReducer from "./slices/productsSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      auth: autReducer,
      products: productsReducer,
      orders: ordersReducer,
      meals: mealsReducer,
      productsCart: productsCartReducer,
      leftovers: leftoversReducer,
      addresses: addressesReducer,
    },
    preloadedState,
  });
}
