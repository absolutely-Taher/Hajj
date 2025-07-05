"use client";

import { configureStore } from "@reduxjs/toolkit";
import addressesReducer from "./slices/addressesSlice";
import authReducer from "./slices/authSlice";
import campaignFiltersAndSortersReducer from "./slices/campaignFiltersAndSortersSlice";
import mealsCartReducer from "./slices/mealsCartSlice";
import mealsOrderReducer from "./slices/mealsOrderSlice";
import mealsReducer from "./slices/mealsSlice";
import ordersReducer from "./slices/ordersSlice";
import productsCartReducer from "./slices/productsCartSlice";
import productsOrderReducer from "./slices/productsOrderSlice";
import productsReducer from "./slices/productsSlice";
import requestsReducer from "./slices/requestsSlice";
import surplusOrderReducer from "./slices/surplusOrderSlice";
import surplusRequestsReducer from "./slices/surplusRequestsSlice";
import surplusReducer from "./slices/surplusSlice";
import systemReducer from "./slices/systemSlice";
import userRequestsReducer from "./slices/userRequestsSlice";
import usersReducer from "./slices/usersSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      auth: authReducer,
      system: systemReducer,
      products: productsReducer,
      orders: ordersReducer,
      meals: mealsReducer,
      mealsOrder: mealsOrderReducer,
      productsCart: productsCartReducer,
      productsOrder: productsOrderReducer,
      mealsCart: mealsCartReducer,
      surplus: surplusReducer,
      surplusRequests: surplusRequestsReducer,
      surplusOrder: surplusOrderReducer,
      addresses: addressesReducer,
      requests: requestsReducer,
      userRequests: userRequestsReducer,
      users: usersReducer,

      campaignFiltersAndSorters: campaignFiltersAndSortersReducer,
    },
    preloadedState,
  });
}
