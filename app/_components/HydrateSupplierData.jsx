"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";
import { setRequests } from "../_lib/_store/slices/requestsSlice";
import { setSurplusRequests } from "../_lib/_store/slices/surplusRequestsSlice";
import { setSurplus } from "../_lib/_store/slices/surplusSlice";

export default function HydrateSupplierData({
  requests,
  surplus,
  supplier,
  products,
  surplusRequests,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (supplier) {
      dispatch(setUser(supplier)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
    if (surplus) {
      dispatch(setSurplus(surplus)); // set Redux with server data
    }
    if (requests) {
      dispatch(setRequests(requests)); // set Redux with server data
    }
    if (surplusRequests) {
      dispatch(setSurplusRequests(surplusRequests)); // set Redux with server data
    }
  }, [supplier, products, surplus, requests, surplusRequests, dispatch]);

  return null;
}
