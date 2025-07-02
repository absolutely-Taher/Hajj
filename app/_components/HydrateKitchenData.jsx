"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAddresses } from "../_lib/_store/slices/addressesSlice";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setMeals } from "../_lib/_store/slices/mealsSlice";
import { setProductsCart } from "../_lib/_store/slices/productsCartSlice";
import { setProductsOrder } from "../_lib/_store/slices/productsOrderSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";
import { setSurplusRequests } from "../_lib/_store/slices/surplusRequestsSlice";
import { setSurplus } from "../_lib/_store/slices/surplusSlice";

export default function HydrateKitchenData({
  kitchen,
  meals,
  surplus,
  surplusRequests,
  products,
  addresses,
  productsOrder,
  cart,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (kitchen) {
      dispatch(setUser(kitchen)); // set Redux with server data
    }
    if (meals) {
      dispatch(setMeals(meals)); // set Redux with server data
    }
    if (surplus) {
      dispatch(setSurplus(surplus)); // set Redux with server data
    }
    if (surplusRequests) {
      dispatch(setSurplusRequests(surplusRequests)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
    if (productsOrder) {
      dispatch(setProductsOrder(productsOrder)); // set Redux with server data
    }
    if (addresses) {
      dispatch(setAddresses(addresses)); // set Redux with server data
    }
    if (cart) {
      dispatch(setProductsCart(cart)); // set Redux with server data
    }
  }, [
    kitchen,
    products,
    addresses,
    cart,
    meals,
    productsOrder,
    surplus,
    surplusRequests,
    dispatch,
  ]);

  return null;
}
