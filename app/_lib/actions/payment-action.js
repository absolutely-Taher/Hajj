"use server";

import { revalidatePath } from "next/cache";
import {
  paymentAPI,
  paymentToUserAPI,
  profitPercentAPI,
} from "../api/paymentAPI";

export async function paymentAction(_, formData) {
  const orderType = formData.get("orderType");
  const orderID = formData.get("orderID");

  console.log(orderType, orderID);

  const resData = await paymentAPI(orderType, orderID);

  if (!resData.success)
    return {
      error: resData.message,
      message: "",
      redirectURL: "",
    };

  return {
    message: resData.message,
    redirectURL: resData.data.redirect_url,
    error: "",
  };
}

export async function paymentToUserAction(_, formData) {
  const userID = formData.get("userID");
  const amount = Number(formData.get("amount"));

  const resData = await paymentToUserAPI(userID, amount);

  if (!resData.success)
    return {
      message: "",
      error: { message: resData.message },
    };

  revalidatePath("/admin/users/**");

  return {
    message: resData.message,
    error: "",
  };
}

export async function profitPercentAction(_, formData) {
  const profitPercent = +formData.get("profitPercent");

  const resData = await profitPercentAPI(profitPercent);

  if (!resData.success)
    return {
      message: "",
      error: resData.message,
    };

  revalidatePath("/admin/profile/settings");

  return {
    message: resData.message,
    error: "",
  };
}
