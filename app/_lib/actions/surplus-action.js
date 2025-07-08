"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v4";
import {
  addSurplus,
  deleteSurplus,
  editSurplus,
  updateSurplusRequestStatus,
} from "../api/surplusAPI";

const schemaAddSurplus = z.object({
  title: z
    .string()
    .min(1, "هذا الحقل مطلوب")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  description: z.string().min(1, "هذا الحقل مطلوب"),

  images: z
    .array(
      z
        .file()
        .min(1, "برجاء رفع صورة واحدة علي الأقل")
        .max(1024 * 1024 * 5, "يجب ألا تزيد الصورة الواحدة عن 5MB")
        .mime(["image/jpg", "image/jpeg"], "يجب أن تكون الصورة بامتداد jpg")
    )
    .min(1, "برجاء رفع صورة واحدة علي الأقل")
    .max(5, "الحد الأقصي للصور 5"),
});
export async function addSurplusAction(_, formData) {
  const title = formData.get("title");
  const description = formData.get("description");
  const images = formData.getAll("images");

  const validInputs = schemaAddSurplus.safeParse({
    title,
    description,
    images,
  });

  if (!validInputs.success)
    return {
      title,
      description,
      images,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };

  const resData = await addSurplus({
    title: validInputs.data.title,
    description: validInputs.data.description,
    images: validInputs.data.images,
  });

  if (!resData.success) {
    return {
      title,
      description,
      images,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/charity", "page");
  revalidatePath("/kitchen/leftovers", "page");
  revalidatePath("/kitchen/leftovers/[leftoverID]", "page");

  return {
    title: "",
    description: "",
    images,

    error: {},
    message: resData.message,
  };
}

export async function deleteSurplusAction(_, formData) {
  const surplusID = formData.get("surplusID");

  const resData = await deleteSurplus(surplusID);

  if (!resData.success) return { error: resData.message };

  revalidatePath("/kitchen/leftovers", "page");

  return {
    message: resData.message,
  };
}

const schemaEditSurplus = z.object({
  title: z
    .string()
    .min(1, "هذا الحقل مطلوب")
    .max(16, "يجب ألا يتخطي الاسم 16 حرف"),
  description: z.string().min(1, "هذا الحقل مطلوب"),

  images: z.array(
    z
      .file()
      .max(1024 * 1024 * 5, "يجب ألا تزيد الصورة الواحدة عن 5MB")
      .mime(["image/jpg", "image/jpeg"], "يجب أن تكون الصورة بامتداد jpg")
  ),
});
export async function editSurplusAction(_, formData) {
  const title = formData.get("title");
  const description = formData.get("description");

  const surplusID = formData.get("id");

  const newImages = formData.getAll("images");
  const oldImages = formData.getAll("oldImages").map((img) => JSON.parse(img));
  const deletedImages = formData
    .getAll("deletedImages")
    .map((img) => JSON.parse(img));

  const validInputs = schemaEditSurplus.safeParse({
    title,
    description,
    images: newImages?.[0]?.size ? newImages : [],
  });

  if (!validInputs.success)
    return {
      title,
      description,

      error: z.treeifyError(validInputs.error).properties,
      message: "",
    };

  if (oldImages.length + newImages.length === 0)
    return {
      title,
      description,

      error: { images: { errors: ["برجاء رفع صورة واحدة علي الأقل"] } },
      message: "",
    };

  const resData = await editSurplus(
    {
      title: validInputs.data.title,
      description: validInputs.data.description,

      newImages: validInputs.data.images,
      oldImages,
      deletedImages,
    },
    surplusID
  );

  if (!resData.success) {
    return {
      title,
      description,

      error: { message: resData.message },
      message: "",
    };
  }

  revalidatePath("/kitchen/leftovers", "page");
  revalidatePath("/kitchen/leftovers/[leftoverID]", "page");

  return {
    title,
    description,

    error: {},
    message: resData.message,
  };
}

export async function updateSurplusRequestStatusAction(_, formData) {
  const orderID = formData.get("orderID");

  const resData = await updateSurplusRequestStatus(orderID);

  if (!resData.success) {
    return {
      error: resData.message,
      message: "",
    };
  }

  revalidatePath(`/kitchen/requests/${orderID}`, "page");

  return {
    error: "",
    message: resData.message,
  };
}
