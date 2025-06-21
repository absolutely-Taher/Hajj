"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setSurplus } from "../_lib/_store/slices/surplusSlice";

export default function HydrateCharityData({ charity, surplus }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (charity) {
      dispatch(setUser(charity)); // set Redux with server data
    }
    if (surplus) {
      dispatch(setSurplus(surplus)); // set Redux with server data
    }
  }, [charity, surplus, dispatch]);

  return null;
}
