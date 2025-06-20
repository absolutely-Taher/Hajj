"use server";

import { revalidatePath } from "next/cache";
import { createOrder } from "../api/kitchenOrderAPI";
import { deleteKitchenCartAction } from "./productCart-action";

export async function createOrderAction(addressID) {
  // const addressID = formData.get("addressID");

  const resData = await createOrder(addressID);

  if (!resData.success) {
    return {
      error: resData.message,
    };
  }

  await deleteKitchenCartAction();

  revalidatePath("/kitchen/cart");

  return {
    message: resData.message,
  };
}

// const schemaEditProduct = z.object({
//   title: z.string().min(1, "هذا الحقل مطلوب"),
//   desc: z.string().min(1, "هذا الحقل مطلوب"),
//   discount: z.number().max(100, "يجب ألا يكون الخصم أكبر من 100%"),
//   minimumOrderQuantity: z
//     .number()
//     .min(1, "يجب أن يكون الحد الأدني منتج واحد علي الأقل"),
//   stock: z.number().min(1, "يجب أن يحتوي المخزون علي منتج واحد علي الأقل"),
//   price: z.number().min(1, "يجب ألا يقل السعر عن ريال واحد"),
// });
// export async function editProductAction(_, formData) {
//   const title = formData.get("title");
//   const desc = formData.get("desc");
//   const discount = Number(formData.get("discount"));
//   const price = Number(formData.get("price"));
//   const minimumOrderQuantity = Number(formData.get("minimumOrderQuantity"));
//   const stock = Number(formData.get("stock"));

//   const productID = formData.get("slug");

//   const validInputs = schemaEditProduct.safeParse({
//     title,
//     desc,
//     discount,
//     price,
//     minimumOrderQuantity,
//     stock,
//   });

//   if (!validInputs.success)
//     return {
//       title,
//       desc,
//       discount,
//       price,
//       minimumOrderQuantity,
//       stock,

//       error: z.treeifyError(validInputs.error).properties,
//     };

//   if (oldImages.length + newImages.length === 0)
//     return {
//       title,
//       desc,
//       discount,
//       price,
//       minimumOrderQuantity,
//       stock,

//       error: { images: { errors: ["برجاء رفع صورة واحدة علي الأقل"] } },
//     };

//   const resData = await editProduct(
//     {
//       title: validInputs.data.title,
//       desc: validInputs.data.desc,
//       discount: validInputs.data.discount,
//       price: validInputs.data.price,
//       minimumOrderQuantity: validInputs.data.minimumOrderQuantity,
//       stock: validInputs.data.stock,
//       newImages: validInputs.data.images,
//       oldImages,
//       deletedImages,
//     },
//     productID
//   );

//   if (!resData.success) {
//     return {
//       title,
//       desc,
//       discount,
//       price,
//       minimumOrderQuantity,
//       stock,

//       error: { message: resData.message },
//     };
//   }

//   revalidatePath("/supplier/supplies-list");

//   return {
//     title,
//     desc,
//     discount,
//     price,
//     minimumOrderQuantity,
//     stock,

//     error: {},
//   };
// }
