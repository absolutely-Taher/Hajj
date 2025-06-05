"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

export function ReduxProvider({ children, initialState }) {
  // Ensure the store is only created once per session
  const storeRef = useRef();
  if (!storeRef.current) {
    storeRef.current = makeStore(initialState);
  }
  return <Provider store={storeRef.current}>{children}</Provider>;
}
