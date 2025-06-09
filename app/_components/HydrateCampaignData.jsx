"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../_lib/_store/slices/authSlice";
import { setMeals } from "../_lib/_store/slices/mealsSlice";

export default function HydrateCampaignData({ campaign, meals }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (campaign) {
      dispatch(setUser(campaign)); // set Redux with server data
    }
    if (meals) {
      dispatch(setMeals(meals)); // set Redux with server data
    }
  }, [campaign, meals, dispatch]);

  return null;
}
