"use server";

import { revalidatePath } from "next/cache";
import { updateMealRequestStatus } from "../api/kitchenOrderAPI";

export async function updateMealRequestStatusAction(_, formData) {
  const orderID = formData.get("orderID");

  const resData = await updateMealRequestStatus(orderID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/kitchen/requests/${orderID}`);

  return {
    error: "",
    message: resData.message,
  };
}
