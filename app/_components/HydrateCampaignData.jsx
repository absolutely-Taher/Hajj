"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAddresses } from "../_lib/_store/slices/addressesSlice";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setMealsCart } from "../_lib/_store/slices/mealsCartSlice";
import { setMeals } from "../_lib/_store/slices/mealsSlice";
import { setOrders } from "../_lib/_store/slices/ordersSlice";

export default function HydrateCampaignData({
  campaign,
  addresses,
  meals,
  cart,
  orders,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (campaign) {
      dispatch(setUser(campaign)); // set Redux with server data
    }
    if (meals) {
      dispatch(setMeals(meals)); // set Redux with server data
    }
    if (addresses) {
      dispatch(setAddresses(addresses)); // set Redux with server data
    }
    if (cart) {
      dispatch(setMealsCart(cart)); // set Redux with server data
    }
    if (orders) {
      dispatch(setOrders(orders)); // set Redux with server data
    }
  }, [campaign, meals, addresses, orders, cart, dispatch]);

  return null;
}
