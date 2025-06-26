"use server";

import { revalidatePath } from "next/cache";
import { createOrder } from "../api/charityOrderAPI";

export async function createOrderAction(_, formData) {
  const addressID = formData.get("addressID");
  const surplusID = formData.get("surplusID");
  const status = formData.get("status");

  if (status !== "approved")
    return {
      message: "",
      error: "لم يتم الموافقة علي حسابك بعد",
    };

  const resData = await createOrder(addressID, surplusID);

  if (!resData.success) {
    return {
      error: resData.message,
    };
  }

  revalidatePath("/charity");

  return {
    message: resData.message,
  };
}
