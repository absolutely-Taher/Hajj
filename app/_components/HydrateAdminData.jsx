"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setLeftovers } from "../_lib/_store/slices/leftoversSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";

export default function HydrateAdminData({
  admin,
  products,
  meals,
  leftovers,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (admin) {
      dispatch(setUser(admin)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
    if (meals) {
      dispatch(setMeals(meals)); // set Redux with server data
    }
    if (leftovers) {
      dispatch(setLeftovers(leftovers)); // set Redux with server data
    }
  }, [admin, products, meals, leftovers, dispatch]);

  return null;
}
