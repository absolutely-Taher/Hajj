"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import { addProduct, deleteProducts, editProduct } from "../api/productAPI";

const schemaAddProduct = z.object({
  title: z
    .string("هذا الحقل مطلوب")
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  desc: z
    .string("هذا الحقل مطلوب")
    .min(5, "يجب أن يكون الوصف 5 أحرف علي الأقل"),
  discount: z
    .number("هذا الحقل مطلوب")
    .max(100, "يجب ألا يكون الخصم أكبر من 100%"),
  minimumOrderQuantity: z
    .number("هذا الحقل مطلوب")
    .min(1, "يجب أن يكون الحد الأدني منتج واحد علي الأقل"),
  stock: z
    .number("هذا الحقل مطلوب")
    .min(1, "يجب أن يحتوي المخزون علي منتج واحد علي الأقل"),
  price: z.number("هذا الحقل مطلوب").min(1, "يجب ألا يقل السعر عن ريال واحد"),

  images: z
    .array(
      z
        .file()
        .max(1024 * 1024 * 5, "يجب ألا تزيد الصورة الواحدة عن 5MB")
        .mime(["image/jpg", "image/jpeg"], "يجب أن تكون الصورة بامتداد jpg")
    )
    .min(1, "برجاء رفع صورة واحدة علي الأقل")
    .max(5, "الحد الأقصي للصور 5"),
});
export async function addProductAction(_, formData) {
  const title = formData.get("title");
  const desc = formData.get("desc");
  const discount = Number(formData.get("discount"));
  const price = Number(formData.get("price"));
  const minimumOrderQuantity = Number(formData.get("minimumOrderQuantity"));
  const stock = Number(formData.get("stock"));
  const images = formData.getAll("images");

  const validInputs = schemaAddProduct.safeParse({
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    images,
  });

  if (!validInputs.success)
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,
      images,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };

  const resData = await addProduct({
    title: validInputs.data.title,
    desc: validInputs.data.desc,
    discount: validInputs.data.discount,
    price: validInputs.data.price,
    minimumOrderQuantity: validInputs.data.minimumOrderQuantity,
    stock: validInputs.data.stock,
    images: validInputs.data.images,
  });

  if (!resData.success) {
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,
      images,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/supplier/supplies-list");

  return {
    title: "",
    desc: "",
    discount: 0,
    price: 0,
    minimumOrderQuantity: 0,
    stock: 0,
    images,

    error: {},
    message: resData.message,
  };
}

export async function deleteProductAction(_, formData) {
  const productID = formData.get("productID");

  const resData = await deleteProducts(productID);

  revalidatePath("/supplier/supplies-list");

  return {
    message: resData.message,
  };
}

const schemaEditProduct = z.object({
  title: z
    .string("هذا الحقل مطلوب")
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  desc: z
    .string("هذا الحقل مطلوب")
    .min(5, "يجب أن يكون الإسم 5 أحرف علي الأقل"),
  discount: z
    .number("هذا الحقل مطلوب")
    .max(100, "يجب ألا يكون الخصم أكبر من 100%"),
  minimumOrderQuantity: z
    .number("هذا الحقل مطلوب")
    .min(1, "يجب أن يكون الحد الأدني منتج واحد علي الأقل"),
  stock: z
    .number("هذا الحقل مطلوب")
    .min(1, "يجب أن يحتوي المخزون علي منتج واحد علي الأقل"),
  price: z.number("هذا الحقل مطلوب").min(1, "يجب ألا يقل السعر عن ريال واحد"),

  images: z.array(
    z
      .file()
      .max(1024 * 1024 * 5, "يجب ألا تزيد الصورة الواحدة عن 5MB")
      .mime(["image/jpg", "image/jpeg"], "يجب أن تكون الصورة بامتداد jpg")
  ),
});
export async function editProductAction(_, formData) {
  const title = formData.get("title");
  const desc = formData.get("desc");
  const discount = Number(formData.get("discount"));
  const price = Number(formData.get("price"));
  const minimumOrderQuantity = Number(formData.get("minimumOrderQuantity"));
  const stock = Number(formData.get("stock"));

  const productID = formData.get("slug");

  const newImages = formData.getAll("images");
  const oldImages = formData.getAll("oldImages").map((img) => JSON.parse(img));
  const deletedImages = formData
    .getAll("deletedImages")
    .map((img) => JSON.parse(img));
  console.log(oldImages + newImages);

  const validInputs = schemaEditProduct.safeParse({
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    images: newImages?.[0]?.size ? newImages : [],
  });

  if (!validInputs.success)
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };

  if (oldImages.length + newImages.length === 0)
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,

      error: { images: { errors: ["برجاء رفع صورة واحدة علي الأقل"] } },
      message: "",
    };

  const resData = await editProduct(
    {
      title: validInputs.data.title,
      desc: validInputs.data.desc,
      discount: validInputs.data.discount,
      price: validInputs.data.price,
      minimumOrderQuantity: validInputs.data.minimumOrderQuantity,
      stock: validInputs.data.stock,
      newImages: validInputs.data.images,
      oldImages,
      deletedImages,
    },
    productID
  );

  if (!resData.success) {
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/supplier/supplies-list");

  return {
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,

    error: {},
    message: resData.message,
  };
}
