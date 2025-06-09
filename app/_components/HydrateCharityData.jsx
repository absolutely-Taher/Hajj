"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setLeftovers } from "../_lib/_store/slices/leftoversSlice";

export default function HydrateCharityData({ charity, leftovers }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (charity) {
      dispatch(setUser(charity)); // set Redux with server data
    }
    if (leftovers) {
      dispatch(setLeftovers(leftovers)); // set Redux with server data
    }
  }, [charity, leftovers, dispatch]);

  return null;
}
