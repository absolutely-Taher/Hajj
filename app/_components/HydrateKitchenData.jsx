"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAddresses } from "../_lib/_store/slices/addressesSlice";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setOrders } from "../_lib/_store/slices/ordersSlice";
import { setProductsCart } from "../_lib/_store/slices/productsCartSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";

export default function HydrateKitchenData({
  kitchen,
  products,
  addresses,
  orders,
  cart,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (kitchen) {
      dispatch(setUser(kitchen)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
    if (orders) {
      dispatch(setOrders(orders)); // set Redux with server data
    }
    if (addresses) {
      dispatch(setAddresses(addresses)); // set Redux with server data
    }
    if (cart) {
      dispatch(setProductsCart(cart)); // set Redux with server data
    }
  }, [kitchen, products, addresses, cart, dispatch]);

  return null;
}
