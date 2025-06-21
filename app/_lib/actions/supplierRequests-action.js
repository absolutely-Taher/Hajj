"use server";

import { revalidatePath } from "next/cache";
import { updateRequestStatus } from "../api/supplierRequestsAPI";

export async function updateRequestStatusAction(_, formData) {
  const orderID = formData.get("orderID");

  const resData = await updateRequestStatus(orderID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/supplier/requests/${orderID}`);

  return {
    error: "",
    message: resData.message,
  };
}
