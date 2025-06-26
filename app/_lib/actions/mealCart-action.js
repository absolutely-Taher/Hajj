"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import {
  addEditCampaignCart,
  deleteCampaignCart,
  deleteMealFromCampaignCart,
} from "../api/mealCartAPI";

export async function deleteCampaignCartAction() {
  const resData = await deleteCampaignCart();

  if (!resData.success) {
    return {
      error: { message: resData.message },
    };
  }

  revalidatePath("/campaign/cart");
  revalidatePath("/campaign");

  return {
    error: {},
    message: resData.message,
  };
}

export async function deleteMealFromCampaignCartAction(_, formData) {
  const mealID = formData.get("id");
  const slug = formData.get("slug");
  console.log("WHAAAAAAAAT!");

  const resData = await deleteMealFromCampaignCart(mealID);

  if (!resData.success) {
  }

  revalidatePath("/campaign/cart");
  revalidatePath("/campaign");
  if (slug) {
    revalidatePath(`/campaign/${slug}`);
  }

  return {
    error: {},
    message: resData.message,
  };
}

const schemaCampaignCart = z.object({
  note: z.string(),
  quantity: z.number("").min(1, "يجب أن تكون الكمية الحد الأدني لطلب المنتج"),
});
export async function addEditCampaignCartAction(_, formData) {
  const note = formData.get("note");
  const quantity = Number(formData.get("quantity"));
  const mealID = formData.get("id");
  const slug = formData.get("slug");

  const validInputs = schemaCampaignCart.safeParse({
    note,
    quantity,
  });

  if (!validInputs.success)
    return {
      note,
      quantity,

      error: z.treeifyError(validInputs.error).properties,
    };

  const resData = await addEditCampaignCart({
    note: validInputs.data.note,
    quantity: validInputs.data.quantity,
    mealId: mealID,
  });

  if (!resData.success) {
    return {
      note,
      quantity,

      error: { message: resData.message },
    };
  }

  revalidatePath("/campaign/cart");
  revalidatePath("/campaign");
  if (slug) {
    revalidatePath(`/campaign/${slug}`);
  }

  return {
    note,
    quantity,

    error: {},
    message: resData.message,
  };
}
