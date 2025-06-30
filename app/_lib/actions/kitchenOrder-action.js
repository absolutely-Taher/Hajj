"use server";

import { revalidatePath } from "next/cache";
import { createOrder } from "../api/kitchenOrderAPI";
import { deleteKitchenCartAction } from "./productCart-action";

export async function createOrderAction(_, formData) {
  const addressID = formData.get("addressID");

  const resData = await createOrder(addressID);

  if (!resData.success) {
    return {
      error: resData.message,
      orderCode: "",
    };
  }

  await deleteKitchenCartAction();

  revalidatePath("/kitchen/cart");

  return {
    message: resData.message,
    orderCode: resData.data.orderCode,
  };
}
