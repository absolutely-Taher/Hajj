"use server";

import { paymentAPI } from "../api/paymentAPI";

export async function paymentAction(_, formData) {
  const orderType = formData.get("orderType");
  const orderID = formData.get("orderID");

  const resData = await paymentAPI(orderType, orderID);

  if (!resData.success)
    return {
      error: resData.message,
    };

  // Rest of operations on success payment
}
