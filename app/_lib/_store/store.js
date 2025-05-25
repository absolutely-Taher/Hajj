"use client";

import { configureStore } from "@reduxjs/toolkit";
import autReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    auth: autReducer,
  },
});

// export function makeStore() {
//   configureStore({
//     reducer: {
//       auth: authSlice,
//     },
//   });
// }
