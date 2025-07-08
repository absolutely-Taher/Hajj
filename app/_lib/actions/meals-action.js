"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import { addMeal, deleteMeal, editMeal } from "../api/mealsAPI";

/**
 * Zod schema for validating meal addition form data.
 * Ensures all required fields are present and valid for adding a new meal.
 */
const schemaAddMeal = z.object({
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
    .min(1, "يجب أن يكون الحد الأدني وجبة واحدة علي الأقل"),
  stock: z
    .number("هذا الحقل مطلوب")
    .min(1, "يجب أن يحتوي المخزون علي وجبة واحدة علي الأقل"),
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
/**
 * Handles the addition of a new meal by validating form data, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing meal details, images, and tags.
 * @returns {Promise<Object>} An object containing the form values, error messages (if any), and a status message.
 */
export async function addMealAction(_, formData) {
  const title = formData.get("title");
  const desc = formData.get("desc");
  const discount = Number(formData.get("discount"));
  const price = Number(formData.get("price"));
  const minimumOrderQuantity = Number(formData.get("minimumOrderQuantity"));
  const stock = Number(formData.get("stock"));
  const images = formData.getAll("images");
  const tags = formData.getAll("tags");

  const validInputs = schemaAddMeal.safeParse({
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    images,
    tags,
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
      tags,

      error: z.treeifyError(validInputs.error).properties,
    };

  const resData = await addMeal({
    title: validInputs.data.title,
    desc: validInputs.data.desc,
    discount: validInputs.data.discount,
    price: validInputs.data.price,
    minimumOrderQuantity: validInputs.data.minimumOrderQuantity,
    stock: validInputs.data.stock,
    images: validInputs.data.images,
    tags,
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
      tags,

      error: { message: resData.message },
    };
  }

  revalidatePath("/kitchen/meals-list", "page");
  // revalidatePath("/kitchen/meals-list/[mealID]", "page");

  return {
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    images,
    tags,

    error: {},
    message: resData.message,
  };
}

/**
 * Handles the deletion of a meal by meal ID, calls the API, and returns the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing the meal ID to delete.
 * @returns {Promise<Object>} An object containing a status message or error from the API.
 */
export async function deleteMealAction(_, formData) {
  const mealID = formData.get("mealID");

  const resData = await deleteMeal(mealID);

  if (!resData.success) return { error: resData.message };

  revalidatePath("/kitchen/meals-list");

  return {
    message: resData.message,
  };
}

/**
 * Zod schema for validating meal edit form data.
 * Ensures all required fields are present and valid for editing an existing meal.
 */
const schemaEditMeal = z.object({
  title: z
    .string()
    .min(1, "هذا الحقل مطلوب")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  desc: z.string().min(1, "هذا الحقل مطلوب"),
  discount: z.number().max(100, "يجب ألا يكون الخصم أكبر من 100%"),
  minimumOrderQuantity: z
    .number()
    .min(1, "يجب أن يكون الحد الأدني منتج واحد علي الأقل"),
  stock: z.number().min(1, "يجب أن يحتوي المخزون علي منتج واحد علي الأقل"),
  price: z.number().min(1, "يجب ألا يقل السعر عن ريال واحد"),

  images: z.array(
    z
      .file()
      .max(1024 * 1024 * 5, "يجب ألا تزيد الصورة الواحدة عن 5MB")
      .mime(["image/jpg", "image/jpeg"], "يجب أن تكون الصورة بامتداد jpg")
  ),
});
/**
 * Handles editing an existing meal by validating form data, managing images and tags, calling the API, and returning the result.
 * @async
 * @param {any} _ - Unused parameter (for compatibility with form actions).
 * @param {FormData} formData - The form data containing updated meal details, images, tags, and meal ID.
 * @returns {Promise<Object>} An object containing the form values, error messages (if any), and a status message.
 */
export async function editMealAction(_, formData) {
  const title = formData.get("title");
  const desc = formData.get("desc");
  const discount = Number(formData.get("discount"));
  const price = Number(formData.get("price"));
  const minimumOrderQuantity = Number(formData.get("minimumOrderQuantity"));
  const stock = Number(formData.get("stock"));

  const mealID = formData.get("slug");

  const tags = formData.getAll("tags");
  const newImages = formData.getAll("images");
  const oldImages = formData.getAll("oldImages").map((img) => JSON.parse(img));
  const deletedImages = formData
    .getAll("deletedImages")
    .map((img) => JSON.parse(img));

  const validInputs = schemaEditMeal.safeParse({
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    tags,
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
      tags,

      error: z.treeifyError(validInputs.error).properties,
    };

  if (oldImages.length + newImages.length === 0)
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,
      tags,

      error: { images: { errors: ["برجاء رفع صورة واحدة علي الأقل"] } },
    };

  const resData = await editMeal(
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
      tags,
    },
    mealID
  );

  if (!resData.success) {
    return {
      title,
      desc,
      discount,
      price,
      minimumOrderQuantity,
      stock,
      tags,

      error: { message: resData.message },
    };
  }

  revalidatePath("/kitchen/meals-list");
  revalidatePath("/kitchen/meals-list/[mealID]");

  return {
    title,
    desc,
    discount,
    price,
    minimumOrderQuantity,
    stock,
    tags,

    error: {},
    message: resData.message,
  };
}
