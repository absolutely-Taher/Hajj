"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";

export default function HydrateUser({ user }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      dispatch(setUser(user)); // set Redux with server data
    }
  }, [user, dispatch]);

  return null;
}
