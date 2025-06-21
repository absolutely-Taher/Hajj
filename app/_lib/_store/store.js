"use client";

import { configureStore } from "@reduxjs/toolkit";
import addressesReducer from "./slices/addressesSlice";
import autReducer from "./slices/authSlice";
import mealsOrderReducer from "./slices/mealsOrderSlice";
import mealsReducer from "./slices/mealsSlice";
import ordersReducer from "./slices/ordersSlice";
import productsCartReducer from "./slices/productsCartSlice";
import productsReducer from "./slices/productsSlice";
import requestsReducer from "./slices/requestsSlice";
import surplusReducer from "./slices/surplusSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      auth: autReducer,
      products: productsReducer,
      orders: ordersReducer,
      meals: mealsReducer,
      mealsOrder: mealsOrderReducer,
      productsCart: productsCartReducer,
      surplus: surplusReducer,
      addresses: addressesReducer,
      requests: requestsReducer,
    },
    preloadedState,
  });
}
