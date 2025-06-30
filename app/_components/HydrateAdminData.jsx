"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setMeals } from "../_lib/_store/slices/mealsSlice";
import { setOrders } from "../_lib/_store/slices/ordersSlice";
import { setProducts } from "../_lib/_store/slices/productsSlice";
import { setSurplus } from "../_lib/_store/slices/surplusSlice";
import { setSystem } from "../_lib/_store/slices/systemSlice";
import { setUserRequests } from "../_lib/_store/slices/userRequestsSlice";
import { setUsers } from "../_lib/_store/slices/usersSlice";

export default function HydrateAdminData({
  admin,
  system,
  users,
  userRequests,
  products,
  meals,
  surplus,
  orders,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (admin) {
      dispatch(setUser(admin)); // set Redux with server data
    }
    if (system) {
      dispatch(setSystem(system)); // set Redux with server data
    }
    if (users) {
      dispatch(setUsers(users)); // set Redux with server data
    }
    if (userRequests) {
      dispatch(setUserRequests(userRequests)); // set Redux with server data
    }
    if (products) {
      dispatch(setProducts(products)); // set Redux with server data
    }
    if (meals) {
      dispatch(setMeals(meals)); // set Redux with server data
    }
    if (surplus) {
      dispatch(setSurplus(surplus)); // set Redux with server data
    }
    if (orders) {
      dispatch(setOrders(orders)); // set Redux with server data
    }
  }, [
    users,
    admin,
    system,
    userRequests,
    products,
    meals,
    surplus,
    orders,
    dispatch,
  ]);

  return null;
}
