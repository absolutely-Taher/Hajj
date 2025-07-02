"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAddresses } from "../_lib/_store/slices/addressesSlice";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setSurplusOrder } from "../_lib/_store/slices/surplusOrderSlice";
import { setSurplus } from "../_lib/_store/slices/surplusSlice";

export default function HydrateCharityData({
  charity,
  surplus,
  addresses,
  surplusOrder,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (charity) {
      dispatch(setUser(charity)); // set Redux with server data
    }
    if (surplus) {
      dispatch(setSurplus(surplus)); // set Redux with server data
    }
    if (addresses) {
      dispatch(setAddresses(addresses)); // set Redux with server data
    }
    if (surplusOrder) {
      dispatch(setSurplusOrder(surplusOrder)); // set Redux with server data
    }
  }, [charity, surplus, addresses, surplusOrder, dispatch]);

  return null;
}
