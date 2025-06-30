"use server";

import { revalidatePath } from "next/cache";
import { createOrder } from "../api/campaignOrderAPI";
import { deleteCampaignCartAction } from "./mealCart-action";

export async function createOrderAction(_, formData) {
  const addressID = formData.get("addressID");
  const kitchenID = formData.get("kitchenID");

  const resData = await createOrder(addressID, kitchenID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
      orderCode: "",
    };
  }

  await deleteCampaignCartAction();

  revalidatePath("/campaign/cart");

  return {
    message: resData.message,
    error: "",

    orderCode: resData.data.orderCode,
  };
}
