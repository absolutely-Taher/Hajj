"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";

export default function HydrateSupplierData({ supplier, products }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (supplier) {
      dispatch(setUser(supplier)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
  }, [supplier, products, dispatch]);

  return null;
}
