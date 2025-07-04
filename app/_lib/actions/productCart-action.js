"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import {
  addEditKitchenCart,
  deleteKitchenCart,
  deleteProductFromKitchenCart,
} from "../api/productCartAPI";

export async function deleteKitchenCartAction() {
  const resData = await deleteKitchenCart();

  if (!resData.success) {
    return {
      error: resData.message,
    };
  }

  revalidatePath("/kitchen/cart");
  // revalidatePath("/kitchen/supplies");

  return {
    error: {},
    message: resData.message,
  };
}

export async function deleteProductFromKitchenCartAction(_, formData) {
  const productID = formData.get("id");
  const slug = formData.get("slug");

  const resData = await deleteProductFromKitchenCart(productID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath("/kitchen", "layout");
  // revalidatePath("/kitchen/cart", "page");
  // revalidatePath("/kitchen/supplies", "page");
  // if (slug) {
  //   revalidatePath(`/kitchen/supplies/${slug}`, "page");
  // }

  return {
    error: {},
    message: resData.message,
  };
}

const schemaKitchenCart = z.object({
  note: z.string(),
  quantity: z.number("").min(1, "يجب أن تكون الكمية الحد الأدني لطلب المنتج"),
});
export async function addEditKitchenCartAction(_, formData) {
  const note = formData.get("note");
  const quantity = Number(formData.get("quantity"));
  const productID = formData.get("id");
  const slug = formData.get("slug");

  const validInputs = schemaKitchenCart.safeParse({
    note,
    quantity,
  });

  if (!validInputs.success)
    return {
      note,
      quantity,

      error: z.treeifyError(validInputs.error).properties,
    };

  const resData = await addEditKitchenCart({
    note: validInputs.data.note,
    quantity: validInputs.data.quantity,
    productId: productID,
  });

  if (!resData.success) {
    return {
      note,
      quantity,

      error: { message: resData.message },
    };
  }

  revalidatePath("/kitchen/cart");
  // revalidatePath("/kitchen/supplies");
  // if (slug) {
  //   revalidatePath(`/kitchen/supplies/${slug}`);
  // }

  return {
    note,
    quantity,

    error: {},
    message: resData.message,
  };
}
