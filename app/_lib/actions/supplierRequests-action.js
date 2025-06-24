"use server";

import { revalidatePath } from "next/cache";
import { updateProductRequestStatus } from "../api/supplierRequestsAPI";

export async function updateProductRequestStatusAction(_, formData) {
  const orderID = formData.get("orderID");

  const resData = await updateProductRequestStatus(orderID);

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
